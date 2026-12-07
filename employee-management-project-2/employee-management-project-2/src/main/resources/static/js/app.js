const $ = (id) => document.getElementById(id);
const API = '/api';
let employees = [];
let deleteTarget = null;
const pageNames = ['dashboard','employees','add','reports','settings'];

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-go]').forEach(el => el.addEventListener('click', e => { e.preventDefault(); navigate(el.dataset.go); }));
  document.querySelectorAll('.side-nav [data-page]').forEach(el => el.addEventListener('click', e => { e.preventDefault(); navigate(el.dataset.page); }));
  $('menuToggle').addEventListener('click', () => $('sidebar').classList.toggle('open'));
  $('employeeForm').addEventListener('submit', saveEmployee);
  $('searchInput').addEventListener('input', renderEmployeeTable);
  $('clearSearch').addEventListener('click', () => { $('searchInput').value=''; renderEmployeeTable(); });
  $('confirmDelete').addEventListener('click', deleteEmployee);
  $('doj').max = new Date().toISOString().slice(0,10);
  window.addEventListener('hashchange', () => navigate(location.hash.slice(1) || 'dashboard', false));
  navigate(location.hash.slice(1) || 'dashboard', false);
  refreshAll();
});

function navigate(page, updateHash=true) {
  if (!pageNames.includes(page)) page = 'dashboard';
  if (updateHash && location.hash !== '#'+page) location.hash = page;
  pageNames.forEach(p => $(p+'Page').classList.toggle('d-none', p !== page));
  document.querySelectorAll('.side-nav [data-page]').forEach(a => a.classList.toggle('active', a.dataset.page === page));
  $('pageCrumb').textContent = page === 'add' ? 'Add employee' : page.charAt(0).toUpperCase()+page.slice(1);
  $('sidebar').classList.remove('open');
  if (page === 'employees') loadEmployees();
  if (page === 'dashboard') loadDashboard();
  if (page === 'add') resetForm();
}
async function request(url, options={}) {
  const response = await fetch(API+url, {headers:{'Content-Type':'application/json', ...(options.headers||{})}, ...options});
  if (response.status === 204) return null;
  const body = await response.json().catch(()=>null);
  if (!response.ok) {
    const detail = body?.validationErrors ? Object.values(body.validationErrors).join(' ') : body?.message;
    throw new Error(detail || `Request failed (${response.status})`);
  }
  return body;
}
async function refreshAll() { await Promise.all([loadDashboard(),loadEmployees()]); }
async function loadDashboard() {
  try {
    const s = await request('/dashboard/stats');
    $('totalEmployees').textContent = s.totalEmployees;
    $('maleEmployees').textContent = s.maleEmployees;
    $('femaleEmployees').textContent = s.femaleEmployees;
    $('otherEmployees').textContent = s.otherEmployees;
    $('salaryTotal').textContent = money(s.totalSalaryExpenditure);
    $('overviewCount').textContent = s.totalEmployees;
    $('maleLegend').textContent=s.maleEmployees; $('femaleLegend').textContent=s.femaleEmployees; $('otherLegend').textContent=s.otherEmployees;
    const total = s.totalEmployees || 1;
    $('maleBar').style.width=(s.maleEmployees/total*100)+'%';
    $('femaleBar').style.width=(s.femaleEmployees/total*100)+'%';
    $('otherBar').style.width=(s.otherEmployees/total*100)+'%';
    renderTable($('recentTable'),s.recentlyAddedEmployees || [],false);
  } catch(e) { toast(e.message,true); }
}
async function loadEmployees() {
  try { employees = await request('/employees') || []; renderEmployeeTable(); }
  catch(e) { $('employeeTable').innerHTML=empty('Unable to load employees',e.message); toast(e.message,true); }
}
function renderEmployeeTable() {
  const term = ($('searchInput')?.value || '').trim().toLowerCase();
  const list = employees.filter(e => !term || String(e.empno).includes(term) || e.empName.toLowerCase().includes(term));
  if ($('employeeCount')) $('employeeCount').textContent = `${list.length} employee${list.length===1?'':'s'} found`;
  renderTable($('employeeTable'),list,true);
}
function renderTable(target, list, actions) {
  if (!list.length) { target.innerHTML=empty('No employees yet','Add an employee to see their information here.'); return; }
  target.innerHTML = `<div class="table-wrap"><table><thead><tr><th>Employee</th><th>Gender</th><th>Date of joining</th><th>Basic salary</th>${actions?'<th>Actions</th>':''}</tr></thead><tbody>${list.map(e=>`<tr><td><div class="emp-cell"><span class="emp-avatar">${escapeHtml(initials(e.empName))}</span><span><span class="emp-name d-block">${escapeHtml(e.empName)}</span><span class="emp-id">EMP-${e.empno}</span></span></div></td><td><span class="gender-pill ${e.gender.toLowerCase()}">${escapeHtml(e.gender)}</span></td><td>${formatDate(e.doj)}</td><td class="salary-cell">${money(e.bsalary)}</td>${actions?`<td><button class="action-btn" title="Edit" data-edit="${e.empno}"><i class="bi bi-pencil"></i></button><button class="action-btn delete" title="Delete" data-delete="${e.empno}"><i class="bi bi-trash3"></i></button></td>`:''}</tr>`).join('')}</tbody></table></div>`;
  target.querySelectorAll('[data-edit]').forEach(b=>b.addEventListener('click',()=>editEmployee(b.dataset.edit)));
  target.querySelectorAll('[data-delete]').forEach(b=>b.addEventListener('click',()=>showDelete(b.dataset.delete)));
}
function empty(title,desc) { return `<div class="empty-state"><i class="bi bi-people"></i><strong>${escapeHtml(title)}</strong><div class="mt-1">${escapeHtml(desc)}</div></div>`; }
function resetForm() {
  $('employeeForm').reset(); $('editingId').value=''; $('formTitle').textContent='Add employee'; $('saveButton').innerHTML='<i class="bi bi-check2"></i> Save employee';
  ['nameError','genderError','dojError','salaryError'].forEach(id=>$(id).textContent='');
  $('doj').max = new Date().toISOString().slice(0,10);
}
async function editEmployee(id) {
  try {
    const e = await request('/employees/'+id);
    $('editingId').value=e.empno; $('empName').value=e.empName; $('doj').value=e.doj; $('salary').value=e.bsalary;
    document.querySelectorAll('input[name="gender"]').forEach(r=>r.checked=r.value===e.gender);
    $('formTitle').textContent='Edit employee'; $('saveButton').innerHTML='<i class="bi bi-check2"></i> Save changes';
    navigate('add');
    $('editingId').value=e.empno; $('empName').value=e.empName; $('doj').value=e.doj; $('salary').value=e.bsalary;
    document.querySelectorAll('input[name="gender"]').forEach(r=>r.checked=r.value===e.gender);
    $('formTitle').textContent='Edit employee'; $('saveButton').innerHTML='<i class="bi bi-check2"></i> Save changes';
  } catch(e) { toast(e.message,true); }
}
async function saveEmployee(event) {
  event.preventDefault();
  ['nameError','genderError','dojError','salaryError'].forEach(id=>$(id).textContent='');
  const name=$('empName').value.trim(), gender=document.querySelector('input[name="gender"]:checked')?.value;
  const doj=$('doj').value, salary=Number($('salary').value);
  let invalid=false;
  if (!name || name.length>100 || !/^[\p{L}][\p{L} .'-]*$/u.test(name)) { $('nameError').textContent='Enter a valid name (maximum 100 characters).'; invalid=true; }
  if (!gender) { $('genderError').textContent='Select a gender.'; invalid=true; }
  if (!doj || doj>new Date().toISOString().slice(0,10)) { $('dojError').textContent='Choose a valid date that is not in the future.'; invalid=true; }
  if (!Number.isFinite(salary) || salary<=0 || !/^\d{1,8}(\.\d{1,2})?$/.test($('salary').value)) { $('salaryError').textContent='Salary must be greater than zero (up to 2 decimals).'; invalid=true; }
  if (invalid) return;
  const payload={empName:name,gender,doj,bsalary:salary};
  const id=$('editingId').value;
  $('saveButton').disabled=true;
  try {
    await request(id?'/employees/'+id:'/employees',{method:id?'PUT':'POST',body:JSON.stringify(payload)});
    toast(id?'Employee updated successfully.':'Employee added successfully.');
    resetForm(); await refreshAll(); navigate('employees');
  } catch(e) { toast(e.message,true); }
  finally { $('saveButton').disabled=false; }
}
function showDelete(id) {
  deleteTarget=id; const e=employees.find(x=>String(x.empno)===String(id));
  $('deleteMessage').textContent=`The record for ${e?.empName || 'this employee'} (EMP-${id}) will be permanently removed. This action cannot be undone.`;
  bootstrap.Modal.getOrCreateInstance($('deleteModal')).show();
}
async function deleteEmployee() {
  if (!deleteTarget) return;
  try {
    await request('/employees/'+deleteTarget,{method:'DELETE'});
    bootstrap.Modal.getOrCreateInstance($('deleteModal')).hide();
    toast('Employee deleted successfully.'); deleteTarget=null; await refreshAll();
  } catch(e) { toast(e.message,true); }
}
function toast(message,error=false) {
  const el=document.createElement('div'); el.className=`toast ${error?'error':''} show`; el.setAttribute('role','status');
  el.innerHTML=`<div class="toast-body"><i class="bi ${error?'bi-exclamation-circle':'bi-check-circle-fill'}"></i><span>${escapeHtml(message)}</span><button type="button" class="btn-close ms-auto" aria-label="Close"></button></div>`;
  $('toastContainer').appendChild(el); el.querySelector('button').onclick=()=>el.remove(); setTimeout(()=>el.remove(),4500);
}
function money(v) { return new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2}).format(Number(v||0)); }
function formatDate(v) { return v ? new Date(v+'T00:00:00').toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'}) : '—'; }
function initials(name) { return (name||'?').split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase(); }
function escapeHtml(value) { return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
