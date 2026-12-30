import {inspect} from './model.mjs';
const by=id=>document.getElementById(id);
const inputs=["sent","received","ack","work"];
export function render(){const result=inspect(...inputs.map(id=>by(id).value));for(const k of Object.keys(result))by(k).textContent=result[k];}
for(const id of inputs)by(id).addEventListener('change',render);render();
