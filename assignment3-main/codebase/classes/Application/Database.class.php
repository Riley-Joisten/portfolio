<?php
namespace Application;
use PDO;

class Database
{
    protected $db;

    public function __construct($schema) {
        $host = getenv('DB_HOST') ?: 'assignment3-postgres';
        $port = getenv('DB_PORT') ?: '5432';
        $user = getenv('DB_USER') ?: 'postgres';
        $password = getenv('DB_PASSWORD') ?: '12345';
        $database = getenv('DB_NAME') ?: 'postgres';
        $schemaName = getenv('DB_SCHEMA') ?: $schema;

        $dsn = "pgsql:host={$host};port={$port};dbname={$database}";
        $this->db = new PDO($dsn, $user, $password);
        $this->db->exec("SET search_path TO {$schemaName}");
    }

    public function getDb() 
    {
        return $this->db;
    }

    public function reseed() {
        $commands = file_get_contents(__DIR__ . '/../../sql/02-seed.sql');
        $this->db->exec($commands);
    }
}
