// Strict CSV parser: quoted commas/newlines, escaped quotes, UTF-8 BOM and CRLF.
export function parseCSV(text){
 if(typeof text!=='string'||!text.trim())throw Error('The CSV is empty.');
 if(text.length>5_000_000)throw Error('CSV files must be smaller than 5 MB.');
 text=text.replace(/^\uFEFF/,'');let rows=[],row=[],field='',quoted=false,closed=false;
 const push=()=>{row.push(field.trim());field='';closed=false;};
 const end=()=>{push();if(row.some(x=>x!==''))rows.push(row);row=[];};
 for(let i=0;i<text.length;i++){let c=text[i];if(quoted){if(c==='"'){if(text[i+1]==='"'){field+='"';i++;}else{quoted=false;closed=true;}}else field+=c;continue;}
 if(c==='"'){if(field||closed)throw Error('Invalid CSV quote.');quoted=true;}
 else if(c===',')push();else if(c==='\n'||c==='\r'){if(c==='\r'&&text[i+1]==='\n')i++;end();}
 else{if(closed&&!/\s/.test(c))throw Error('Unexpected text after a CSV quote.');if(!closed)field+=c;}}
 if(quoted)throw Error('Unclosed CSV quote.');if(field||row.length||closed)end();
 if(rows.length<2)throw Error('CSV needs a header and at least one data row.');
 const headers=rows.shift().map(x=>x.toLowerCase());if(new Set(headers).size!==headers.length)throw Error('Duplicate CSV headers.');
 return rows.map((r,i)=>{if(r.length!==headers.length)throw Error(`CSV row ${i+2} has the wrong number of columns.`);return Object.fromEntries(headers.map((h,j)=>[h,r[j]]));});
}
