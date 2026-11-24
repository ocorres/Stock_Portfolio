import {parseCSV} from './csv.js';
export function parseMetadata(text){const map=new Map();for(const r of parseCSV(text)){const ticker=(r.ticker??'').trim().toUpperCase();if(!ticker||!r.company||!r.sector)throw Error('Metadata requires ticker, company and sector for every row.');if(map.has(ticker))throw Error(`Duplicate metadata for ${ticker}.`);map.set(ticker,{ticker,company:r.company,sector:r.sector});}return map;}
export function prepareDataset(text,metadata){
 const groups=new Map(),warnings=[];let duplicates=0;
 const rows=parseCSV(text);if(rows.length>30000)throw Error('Use at most 30,000 price rows.');
 for(const r of rows){const ticker=(r.ticker??'').toUpperCase();const date=r.date??'';const price=Number(r.adjusted_close);
 if(!ticker||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(date))||new Date(date).toISOString().slice(0,10)!==date)throw Error('Prices require ticker and valid YYYY-MM-DD dates.');
 if(!r.adjusted_close?.trim()||!Number.isFinite(price)||price<=0)throw Error(`Invalid adjusted_close for ${ticker} on ${date}.`);
 if(!groups.has(ticker))groups.set(ticker,new Map());const prices=groups.get(ticker);
 if(prices.has(date)){if(prices.get(date)!==price)throw Error(`Conflicting prices for ${ticker} on ${date}.`);duplicates++;}prices.set(date,price);}
 if(groups.size<4||groups.size>20)throw Error('Upload between 4 and 20 distinct companies.');
 const tickers=[...groups.keys()].sort();const missing=tickers.filter(t=>!metadata.has(t));if(missing.length)throw Error(`Upload metadata for: ${missing.join(', ')}. Required columns: ticker, company, sector.`);
 // Sector labels retain provider spelling; grouping is case-insensitive.
 const sectors=new Set(tickers.map(t=>metadata.get(t).sector.trim().toLowerCase()));if(sectors.size<3)throw Error('At least three sectors are required to suggest a portfolio.');
 const allDates=new Set([...groups.values()].flatMap(m=>[...m.keys()]));
 const dates=[...groups.get(tickers[0]).keys()].filter(d=>tickers.every(t=>groups.get(t).has(d))).sort();
 if(dates.length<3)throw Error('At least three common trading dates are needed to calculate volatility.');
 if(duplicates)warnings.push(`Removed ${duplicates} identical duplicate price rows.`);
 const dropped=allDates.size-dates.length;if(dropped)warnings.push(`Excluded ${dropped} dates without prices for every company. No prices were filled in. Gaps may affect annualized volatility.`);
 const span=(Date.parse(dates.at(-1))-Date.parse(dates[0]))/86400000;
 if(span<300||span>400||dates.length<200||dates.length>270)warnings.push('This dataset is outside the expected one-year daily-data range. Use approximately one year of daily prices for the assignment.');
 return {dates,sectors:sectors.size,warnings,stocks:tickers.map(t=>({...metadata.get(t),prices:dates.map(d=>groups.get(t).get(d))})),rowCount:rows.length};
}
