-- CL-0B runtime layout prototype. All nutrition values per 100 g.
pragma foreign_keys=on;
pragma user_version=3;
create table catalog_meta(key text primary key,value text not null) strict;
create table items(
 row_id integer primary key,
 id text not null unique, kind text not null check(kind in ('food','recipe','meal')),
 name text not null, name_key text not null, category text, preparation text, variety text,
 component text, fat_content text, brand text,
 default_amount real, measure_unit text check(measure_unit in ('g','mL')),
 grams_per_ml real, quantity_grams real, source_label text not null, source_url text not null,
 form_rank integer not null check(form_rank>=0), variant_rank integer not null check(variant_rank>=0),
 check((default_amount is null and measure_unit is null and grams_per_ml is null) or
 (default_amount is not null and default_amount>0 and measure_unit is not null and
 ((measure_unit='g' and grams_per_ml is null and default_amount<=5000) or
 (measure_unit='mL' and grams_per_ml is not null and grams_per_ml>0 and default_amount*grams_per_ml<=5000)))),
 check(quantity_grams is null or (quantity_grams>0 and quantity_grams<=5000))
) strict;
create index items_kind_name on items(kind,name_key,id);
create index items_category_name on items(category,name_key,id);
create table aliases(item_id integer not null references items(row_id),alias_key text not null,alias text not null,locale text not null default '',primary key(item_id,alias_key,locale)) strict;
create index aliases_exact on aliases(alias_key,item_id);
create table barcodes(gtin text primary key,item_id integer not null references items(row_id)) strict;
create index barcodes_item on barcodes(item_id,gtin);
-- Exact prior definitions that cannot safely be mapped, never included in normal FTS.
create table compatibility_foods(id text primary key,food_json text not null check(json_valid(food_json))) strict;
-- Explicit curator ordering applies only to an exact normalized broad query, never to explicit variant searches.
create table search_priority(query_key text not null,item_id integer not null references items(row_id),position integer not null check(position>=0),primary key(query_key,item_id),unique(query_key,position)) strict;
create table legacy_ids(legacy_id text primary key,item_id integer not null references items(row_id)) strict;
create table components(parent_id integer not null references items(row_id),position integer not null,child_id integer not null references items(row_id),grams real not null check(grams>0),primary key(parent_id,position),check(parent_id<>child_id)) strict;
create virtual table item_search using fts5(name,aliases,attributes,tokenize='unicode61 remove_diacritics 2',prefix='2 3');
create table search_terms(term text primary key) strict;
create table term_deletions(signature text not null,term text not null references search_terms(term),primary key(signature,term)) without rowid, strict;

-- Recipe composition provenance fetched only on detail lookup, not FTS hydration.
create table recipe_metadata(item_id integer primary key references items(row_id),recipe_json text not null check(json_valid(recipe_json))) strict;
