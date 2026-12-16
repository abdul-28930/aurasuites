-- One booking number (WhatsApp first, then calls) for every Aura Suites location.
-- Safe to run more than once. Run it after 007_storage_bucket.sql.
update hotels set phone = '9600188525';
