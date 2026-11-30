export function parseTotalAmount(value:unknown):number|null{
 if(value===undefined||value===null||value==='')return null;
 if(typeof value!=='string'&&typeof value!=='number')throw Error('Enter a valid total amount.');
 const amount=Number(value);
 if(!Number.isFinite(amount)||amount<0||amount>100000000)throw Error('Enter a total amount between 0 and 100,000,000 AED.');
 return Math.round((amount+Number.EPSILON)*100)/100;
}
export function withoutItemPrices(record:any){
 const {price,...clean}=record;
 return clean.kind==='request'?{...clean,items:clean.items.map((item:any)=>{const {price,...details}=item;return details})}:clean;
}
export function canEditTotal(user:any,request:any){return Boolean(user&&request&&request.buyer===user.email&&['purchaser','admin'].includes(user.role)&&['Approved','Purchasing','Completed','Received'].includes(request.status));}
export function isPurchaseHistory(request:any){return ['Completed','Received'].includes(request.status);}
export function isPurchasePending(request:any){return ['Approved','Purchasing'].includes(request.status);}
export function canCompletePurchase(user:any,request:any){return Boolean(user&&request&&request.buyer===user.email&&['purchaser','admin'].includes(user.role)&&isPurchasePending(request));}
export function canConfirmReceipt(user:any,request:any){return Boolean(user&&request&&request.email===user.email&&request.status==='Completed');}
export function requestStatusLabel(status:string){return status==='Completed'?'Purchased · awaiting receipt':status==='Received'?'Received':status==='Pending'?'Awaiting manager approval':status;}

export function canViewHistory(user:any){return Boolean(user&&['admin','manager'].includes(user.role));}
export function canReadRequest(user:any,request:any){
 if(!user)return false;
 if(user.role==='purchaser')return request.buyer===user.email&&isPurchasePending(request);
 if(user.role==='admin'||(user.role==='manager'&&request.manager===user.email))return true;
 // The requester still needs their completed list until they confirm receipt.
 if(isPurchaseHistory(request))return request.status==='Completed'&&request.email===user.email;
 return request.email===user.email||request.buyer===user.email;
}
