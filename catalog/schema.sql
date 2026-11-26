-- CL-0 master schema, not an installed runtime asset.
pragma foreign_keys=on;
pragma user_version=1;
create table source_datasets (
 id text primary key, release text not null, url text not null,
 sha256 text not null check(length(sha256)=64 and sha256 not glob '*[^0-9a-f]*'),
 rights text not null, attribution text not null
) strict;
create table source_records (
 dataset_id text not null references source_datasets(id), record_id text not null,
 description text not null, primary key(dataset_id,record_id)
) strict;
create table classifications (
 id text primary key, parent_id text references classifications(id), name text not null
) strict;
create table entities (
 id text primary key, kind text not null check(kind in ('food','recipe','meal')),
 name text not null check(length(trim(name))>0), classification_id text not null references classifications(id),
 identity_key text not null unique, preparation text, variety text, component text, brand text,
 status text not null check(status in ('draft','active','retired'))
) strict;
create table aliases (
 entity_id text not null references entities(id), alias text not null, locale text not null default '',
 primary key(entity_id,alias,locale)
) strict;
create table entity_sources (
 entity_id text not null references entities(id), dataset_id text not null, record_id text not null,
 primary key(entity_id,dataset_id,record_id),
 foreign key(dataset_id,record_id) references source_records(dataset_id,record_id)
) strict;
create table nutrient_definitions (
 key text primary key, unit text not null
) strict;
create table nutrients (
 entity_id text not null references entities(id), nutrient_key text not null references nutrient_definitions(key),
 amount real check(amount>=0 and amount<1e308),
 method text not null check(method in ('reported','derived','calculated','unknown')),
 dataset_id text, record_id text, evidence text,
 primary key(entity_id,nutrient_key),
 foreign key(dataset_id,record_id) references source_records(dataset_id,record_id),
 check((dataset_id is null)=(record_id is null)),
 check((method='unknown' and amount is null) or
 (method<>'unknown' and amount is not null and evidence is not null and length(trim(evidence))>0)),
 check(method<>'reported' or dataset_id is not null)
) strict;
create table portions (
 entity_id text primary key references entities(id), amount real not null check(amount>0 and amount<1e308),
 unit text not null check(unit in ('g','mL')), evidence text not null check(length(trim(evidence))>0),
 grams_per_ml real, density_evidence text,
 check((unit='g' and grams_per_ml is null and density_evidence is null) or
 (unit='mL' and grams_per_ml is not null and grams_per_ml>0 and grams_per_ml<1e308
 and density_evidence is not null and length(trim(density_evidence))>0)),
 check((unit='g' and amount<=5000) or (unit='mL' and amount*grams_per_ml<=5000))
) strict;
create table recipe_preparation (
 entity_id text primary key references entities(id), method text not null
 check(method in ('published','ingredient_calculated','yield_adjusted','retention_adjusted','standardized')),
 finished_grams real check(finished_grams>0 and finished_grams<1e308), evidence text not null
) strict;
create table components (
 parent_id text not null references entities(id), position integer not null check(position>=0),
 child_id text not null references entities(id), grams real not null check(grams>0 and grams<1e308),
 evidence text not null check(length(trim(evidence))>0),
 primary key(parent_id,position), check(parent_id<>child_id)
) strict;
create trigger component_kind_insert before insert on components begin
 select case when not exists(select 1 from entities p, entities c where p.id=new.parent_id and c.id=new.child_id
 and ((p.kind='recipe' and c.kind='food') or (p.kind='meal' and c.kind in ('food','recipe'))))
 then raise(abort,'invalid component kinds') end;
end;
create trigger component_kind_update before update on components begin
 select case when not exists(select 1 from entities p, entities c where p.id=new.parent_id and c.id=new.child_id
 and ((p.kind='recipe' and c.kind='food') or (p.kind='meal' and c.kind in ('food','recipe'))))
 then raise(abort,'invalid component kinds') end;
end;
create trigger immutable_entity_kind before update of kind on entities
 when old.kind<>new.kind begin select raise(abort,'entity kind is immutable'); end;
create table barcodes (
 gtin text primary key check(length(gtin)=14 and gtin not glob '*[^0-9]*'),
 entity_id text not null references entities(id), evidence text not null check(length(trim(evidence))>0)
) strict;
create table legacy_identifiers (
 legacy_id text primary key, entity_id text not null references entities(id), evidence text not null
) strict;
create virtual table entity_search using fts5(entity_id unindexed,name,aliases,attributes,
 tokenize='unicode61 remove_diacritics 2');

-- Explicit publication metadata; never infer the primary source, fat variation or quantity shortcut.
create table entity_publication (
 entity_id text primary key references entities(id), source_label text not null check(length(trim(source_label))>0),
 source_url text not null, dataset_id text, record_id text,
 fat_content text, quantity_grams real check(quantity_grams>0 and quantity_grams<=5000), quantity_evidence text,
 check((dataset_id is null)=(record_id is null)),
 check(quantity_grams is null or (quantity_evidence is not null and length(trim(quantity_evidence))>0)),
 foreign key(entity_id,dataset_id,record_id) references entity_sources(entity_id,dataset_id,record_id)
) strict;
