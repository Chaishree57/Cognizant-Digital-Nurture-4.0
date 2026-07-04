DECLARE
BEGIN
    FOR rec IN (
        SELECT l.LOAN_ID, l.INTEREST_RATE
        FROM LOANS l
        JOIN CUSTOMERS c
        ON l.CUSTOMER_ID = c.CUSTOMER_ID
        WHERE c.AGE > 60
    )
    LOOP
        UPDATE LOANS
        SET INTEREST_RATE = INTEREST_RATE - 1
        WHERE LOAN_ID = rec.LOAN_ID;
    END LOOP;

    COMMIT;

    DBMS_OUTPUT.PUT_LINE('Interest rates updated successfully.');
END;
/