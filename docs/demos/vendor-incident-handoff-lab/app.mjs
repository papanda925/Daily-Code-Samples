import {inspect} from './model.mjs';
const by=id=>document.getElementById(id);
export function render(){const r=inspect(by('vendor').value,by('client').value,by('own').value);by('inquiry').textContent=r.inquiry;by('customer').textContent=r.customer;by('internal').textContent=r.internal;by('status').textContent=r.closure?'業務状況：一致':'業務状況：確認継続';}
for(const id of ['vendor','client','own'])by(id).addEventListener('change',render);render();
