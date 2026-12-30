CREATE DATABASE IF NOT EXISTS visitor_registration
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE visitor_registration;

-- Create visits table
CREATE TABLE IF NOT EXISTS visits (
    id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(150) NOT NULL,
    document_number VARCHAR(20) NOT NULL,
    visit_reason VARCHAR(50) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME NULL DEFAULT NULL
);

-- Create visit registration procedure
DROP PROCEDURE IF EXISTS sp_create_visit;

DELIMITER //

CREATE PROCEDURE sp_create_visit(
    IN p_full_name VARCHAR(150),
    IN p_document_number VARCHAR(20),
    IN p_visit_reason VARCHAR(50)
)
BEGIN
    INSERT INTO visits (
        full_name,
        document_number,
        visit_reason
    )
    VALUES (
        TRIM(p_full_name),
        TRIM(p_document_number),
        p_visit_reason
    );
END //

DELIMITER ;

-- Create procedure to retrieve today's visits
DROP PROCEDURE IF EXISTS sp_get_visits;

DELIMITER //

CREATE PROCEDURE sp_get_visits()
BEGIN
    SELECT
        id,
        full_name,
        document_number,
        visit_reason,
        created_at
    FROM visits
    WHERE DATE(created_at) = CURDATE()
    ORDER BY created_at DESC;
END //

DELIMITER ;

-- Create visit update procedure
DROP PROCEDURE IF EXISTS sp_update_visit;

DELIMITER //

CREATE PROCEDURE sp_update_visit(
    IN p_visit_id INT,
    IN p_full_name VARCHAR(150),
    IN p_document_number VARCHAR(20),
    IN p_visit_reason VARCHAR(50)
)
BEGIN
    UPDATE visits
    SET
        full_name = TRIM(p_full_name),
        document_number = TRIM(p_document_number),
        visit_reason = p_visit_reason,
        updated_at = CURRENT_TIMESTAMP
    WHERE id = p_visit_id;
END //

DELIMITER ;

-- Create visit deletion procedure
DROP PROCEDURE IF EXISTS sp_delete_visit;

DELIMITER //

CREATE PROCEDURE sp_delete_visit(
    IN p_visit_id INT
)
BEGIN
    DELETE FROM visits
    WHERE id = p_visit_id;
END //

DELIMITER ;
