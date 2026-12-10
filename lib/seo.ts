import {canonical,site} from "./site";
export function jsonLd(value:unknown){return JSON.stringify(value).replace(/</g,"\\u003c");}
export const publisher = {"@type":"Organization",name:site.name,url:canonical("/"),logo:{"@type":"ImageObject",url:canonical("/logo.png")}};
export function breadcrumbs(items:{name:string;path:string}[]){return {"@context":"https://schema.org","@type":"BreadcrumbList",itemListElement:items.map((item,index)=>({"@type":"ListItem",position:index+1,name:item.name,item:canonical(item.path)}))};}
export function socialMetadata(title:string,description:string,path:string,type:"article"|"website"="website"){return {title,description,alternates:{canonical:canonical(path)},openGraph:{type,title,description,url:canonical(path),siteName:site.name,images:[{url:"/social-preview.png",width:1200,height:630,alt:"Obtriq — Signal over noise."}]},twitter:{card:"summary_large_image" as const,title,description,images:["/social-preview.png"]}};}
