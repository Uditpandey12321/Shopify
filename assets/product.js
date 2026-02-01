document.getElementById('product-form').addEventListener('submit',e=>{
e.preventDefault();
const id=document.querySelector('[name="id"]').value;
const plan=document.querySelector('[name="selling_plan"]:checked');
let data={id,quantity:1};
if(plan)data.selling_plan=plan.value;
fetch('/cart/add.js',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
.then(()=>location.href='/checkout');
});