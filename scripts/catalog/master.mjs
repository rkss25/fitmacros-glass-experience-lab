import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../../'+p,import.meta.url),'utf8');
export const units=JSON.parse(read('catalog/nutrient-units.json'));
export function createMaster(path=':memory:'){
 const db=new DatabaseSync(path);
 db.exec(read('catalog/schema.sql'));
 const insert=db.prepare('insert into nutrient_definitions values (?,?)');
 for(const [key,unit] of Object.entries(units))insert.run(key,unit);
 return db;
}
export function validateMaster(db,{production=false}={}){
 const failures=[];
 const checks=[
 ['foreign keys','pragma foreign_key_check'],
 ['integrity',"select * from pragma_integrity_check where integrity_check<>'ok'"],
 ['nutrient definitions',"select count(*) n from nutrient_definitions having n<>37"],
 ['active nutrient slots',"select e.id from entities e left join nutrients n on e.id=n.entity_id where e.status='active' group by e.id having count(n.nutrient_key)<>37"],
 ['active core nutrition',"select e.id from entities e left join nutrients n on e.id=n.entity_id and n.nutrient_key in ('calories','protein','carbohydrates','total_fat') and n.amount is not null where e.status='active' group by e.id having count(n.nutrient_key)<>4"],
 ['active portions',"select e.id from entities e left join portions p on e.id=p.entity_id where e.status='active' and p.entity_id is null"],
 ['active food sources',"select e.id from entities e left join entity_sources s on e.id=s.entity_id where e.status='active' and e.kind='food' and s.entity_id is null"],
 ['active components',"select c.parent_id from components c join entities p on c.parent_id=p.id join entities e on c.child_id=e.id where p.status='active' and e.status<>'active'"],
 ['recipe metadata',"select e.id from entities e left join recipe_preparation r on e.id=r.entity_id where e.status='active' and e.kind='recipe' and r.entity_id is null"],
 ['meal composition',"select e.id from entities e left join components c on e.id=c.parent_id where e.status='active' and e.kind='meal' and c.parent_id is null"]
 ];
 if(production)checks.push(['nonempty food catalog',"select count(*) n from entities where status='active' and kind='food' having n=0"]);
 for(const [name,sql] of checks){const rows=db.prepare(sql).all();if(rows.length)failures.push({name,rows});}
 return failures;
}
export function rebuildSearch(db){
 db.exec("delete from entity_search; insert into entity_search select e.id,e.name,coalesce((select group_concat(alias,' ') from (select alias from aliases where entity_id=e.id order by alias,locale)),''),trim(coalesce(e.preparation,'')||' '||coalesce(e.variety,'')||' '||coalesce(e.component,'')||' '||coalesce(e.brand,'')||' '||e.classification_id) from entities e where e.status='active' order by e.id;");
}
