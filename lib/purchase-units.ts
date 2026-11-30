export const purchaseUnits = ['pcs','box','carton','carton box','kg','g','pack','bottle','case','bag','roll','jar','set','ream','liter','meter'];
export function unitLabel(unit:string){return ['each','piece','pieces','pc','ps'].includes((unit||'').toLowerCase())?'pcs':unit||'pcs';}
export function unitOptions(catalogUnit:string){const unit=unitLabel(catalogUnit);return purchaseUnits.includes(unit)?purchaseUnits:[unit,...purchaseUnits];}
export function requestUnit(value:unknown,catalogUnit:string){if(value===undefined)return catalogUnit;if(typeof value!=='string'||!unitOptions(catalogUnit).includes(value))throw Error('Choose a valid unit for each item.');return value;}
