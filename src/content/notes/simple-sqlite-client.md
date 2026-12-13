---
title: Simple SQLite Client
project: 4d-plugin-simple-sqlite-client
description: Run SQL statements against a SQLite database from 4D.
---

`4d-plugin-simple-sqlite-client` is a small wrapper around `libsqlite3`.

## Signature

```4d
status:=SQLite EXECUTE (path;sql{;values{;format}})
```

`path` is the database file, `sql` is the statement to prepare, and `values` is an optional collection of bound values.

## Example

```4d
var $path; $sql : Text

$path:="/Users/Shared/example.sqlite"
$sql:="select id, email from people where email like ?"

$status:=SQLite EXECUTE ($path; $sql; New collection ("%@example.com"))
```

Blobs are returned as base64 text, `Null` as `null`, and floating-point values as doubles. See the repository for the full result format.
