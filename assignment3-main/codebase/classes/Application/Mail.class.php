<?php
namespace Application;

use PDO; // Add this line to import the PDO class

class Mail
{
    protected $db;

    public function __construct($db) {
        $this->db = $db;
    }

    public function createMail($userId, $name, $message)
    {
        $stmt = $this->db->prepare("INSERT INTO mail (userId, name, message) VALUES (:userId, :name, :message)");
        $stmt->execute(['userId' => $userId, 'name' => $name, 'message' => $message]);

        return $this->db->lastInsertId();
    }

    public function listMail($userId) 
    {
        $stmt = $this->db->prepare("SELECT id, name, message FROM mail WHERE userId = :userId ORDER BY id");
        $stmt->execute(['userId' => $userId]);

        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
}
