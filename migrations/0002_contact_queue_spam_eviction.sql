DROP TRIGGER IF EXISTS trg_contact_responses_queue_limit;

CREATE TRIGGER trg_contact_responses_queue_limit
BEFORE INSERT ON contact_responses
WHEN (SELECT COUNT(*) FROM contact_responses) >= 500
BEGIN
    DELETE FROM contact_responses
    WHERE response_id = COALESCE(
        (
            SELECT response_id FROM contact_responses
            WHERE read_at IS NOT NULL
            ORDER BY entry_date ASC, response_id ASC
            LIMIT 1
        ),
        (
            SELECT response_id FROM contact_responses
            WHERE read_at IS NULL AND spam_score >= 30
            ORDER BY entry_date ASC, response_id ASC
            LIMIT 1
        )
    );
    SELECT CASE
        WHEN (SELECT COUNT(*) FROM contact_responses) >= 500
        THEN RAISE(ABORT, 'contact_response_queue_full')
    END;
END;
