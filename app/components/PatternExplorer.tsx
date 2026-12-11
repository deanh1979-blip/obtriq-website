'use client';

import {useState} from 'react';
import {FileText, Search, Layers3, BookOpen, ArrowRight} from 'lucide-react';

const categories=[
 {name:'Acquisition',questions:['Is the acquisition announced or completed?','What terms, financing and conditions are disclosed?','Which historical deals had a comparable structure and stage?','What happened next, and over which period?']},
 {name:'FDA update',questions:['Which product, indication and regulatory decision are described?','Is this a decision, a submission or a clinical update?','Which earlier events involved a comparable decision and context?','What subsequent disclosures and market observations complete the record?']},
 {name:'Offering',questions:['What securities, terms and transaction stage are disclosed?','How could the financing change cash and share count?','Which earlier financings had a comparable structure and context?','Was the transaction completed, amended or withdrawn?']},
 {name:'Partnership',questions:['Who are the named parties, and what is agreed?','Are economics, commitments and conditions clearly disclosed?','Which earlier agreements had comparable terms and scope?','What later disclosures show progress against the agreement?']},
 {name:'Share structure',questions:['What do current filings disclose about the share structure?','Are outstanding shares, float and potential issuance being distinguished?','Are earlier observations comparable in liquidity and company context?','What changed in the share structure and subsequent trading record?']},
];
const stages=[{Icon:FileText,label:'Read the source'},{Icon:Search,label:'Interpret the event'},{Icon:Layers3,label:'Compare the context'},{Icon:BookOpen,label:'Track the outcome'}];

export default function PatternExplorer(){
 const [selected,setSelected]=useState(0);
 const current=categories[selected];
 return <div className="pattern-explorer">
  <div className="pattern-tabs" role="tablist" aria-label="Explore catalyst research questions">{categories.map((category,index)=><button type="button" role="tab" id={`pattern-tab-${index}`} aria-selected={selected===index} aria-controls={`pattern-panel-${index}`} tabIndex={selected===index?0:-1} key={category.name} onClick={()=>setSelected(index)} onKeyDown={event=>{
   let next=index;
   if(event.key==='ArrowRight')next=(index+1)%categories.length;
   else if(event.key==='ArrowLeft')next=(index+categories.length-1)%categories.length;
   else if(event.key==='Home')next=0;
   else if(event.key==='End')next=categories.length-1;
   else return;
   event.preventDefault();setSelected(next);
   event.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  }}>{category.name}</button>)}</div>
  <div role="tabpanel" id={`pattern-panel-${selected}`} aria-labelledby={`pattern-tab-${selected}`} tabIndex={0}>
   <figure className="research-flow"><figcaption><span className="eyebrow">{current.name.toUpperCase()} / RESEARCH QUESTIONS</span><strong>Research the story behind the move.</strong></figcaption><ol>{stages.map(({Icon,label},index)=><li key={label}><div className="flow-top"><Icon aria-hidden="true"/><span>0{index+1}</span></div><h3>{label}</h3><p>{current.questions[index]}</p><ArrowRight className="flow-arrow" aria-hidden="true"/></li>)}</ol><p className="visual-footnote">Educational examples, not live research, predictions or performance results.</p></figure>
  </div>
 </div>;
}
