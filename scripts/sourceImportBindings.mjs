import ts from 'typescript';

/** Metro rejects duplicate local import bindings, even type-only aliases.
 * TypeScript's parseDiagnostics alone does not report these collisions. */
export function duplicateImportBindings(source){
 const seen=new Set(),duplicates=[];
 const add=name=>{
  if(!name)return;
  if(seen.has(name.text))duplicates.push(name);
  else seen.add(name.text);
 };
 for(const statement of source.statements){
  if(ts.isImportEqualsDeclaration(statement)){add(statement.name);continue;}
  if(!ts.isImportDeclaration(statement))continue;
  const clause=statement.importClause;
  if(!clause)continue;
  add(clause.name);
  const bindings=clause.namedBindings;
  if(!bindings)continue;
  if(ts.isNamespaceImport(bindings))add(bindings.name);
  else for(const element of bindings.elements)add(element.name);
 }
 return duplicates;
}
