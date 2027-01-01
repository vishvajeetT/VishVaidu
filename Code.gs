const SHEET_NAME = 'Wedding RSVPs';
function getSheet_(){
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  let sh=ss.getSheetByName(SHEET_NAME);
  if(!sh){sh=ss.insertSheet(SHEET_NAME);sh.appendRow(['Timestamp','Name / Family','Attendance','Guest count']);}
  return sh;
}
function doGet(e){
  const action=(e&&e.parameter&&e.parameter.action)||'count';
  if(action==='count'){
    const sh=getSheet_();const rows=sh.getLastRow()>1?sh.getRange(2,3,sh.getLastRow()-1,2).getValues():[];
    const total=rows.reduce((sum,row)=>String(row[0]).startsWith('Yes')?sum+(Number(row[1])||0):sum,0);
    return json_({ok:true,confirmedGuests:total,responses:rows.length});
  }
  return json_({ok:false,error:'Unknown action'});
}
function doPost(e){
  try{
    const data=JSON.parse((e.postData&&e.postData.contents)||'{}');
    const name=String(data.name||'').trim();const attendance=String(data.attendance||'');
    const guests=Number(data.guests)||0;
    if(!name||!['Yes, happily attending','Sorry, unable to attend'].includes(attendance))throw new Error('Invalid RSVP');
    if(attendance.startsWith('Yes')&&(guests<1||guests>10))throw new Error('Guest count must be 1–10');
    getSheet_().appendRow([new Date(),name,attendance,attendance.startsWith('Yes')?guests:0]);
    return json_({ok:true});
  }catch(err){return json_({ok:false,error:String(err)});}
}
function json_(obj){return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);}
