DECLARE
BEGIN
    FOR rec IN (
        SELECT CUSTOMER_ID
        FROM CUSTOMERS
        WHERE BALANCE > 10000
    )
    LOOP
        UPDATE CUSTOMERS
        SET ISVIP = 'TRUE'
        WHERE CUSTOMER_ID = rec.CUSTOMER_ID;
    END LOOP;

    COMMIT;

    DBMS_OUTPUT.PUT_LINE('VIP customers updated successfully.');
END;
/