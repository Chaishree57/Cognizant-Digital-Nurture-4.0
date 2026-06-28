DECLARE
BEGIN
    FOR rec IN (
        SELECT c.NAME,
               l.LOAN_ID,
               l.DUE_DATE
        FROM CUSTOMERS c
        JOIN LOANS l
        ON c.CUSTOMER_ID = l.CUSTOMER_ID
        WHERE l.DUE_DATE BETWEEN SYSDATE AND SYSDATE + 30
    )
    LOOP
        DBMS_OUTPUT.PUT_LINE(
            'Reminder: Dear ' || rec.NAME ||
            ', your Loan ID ' || rec.LOAN_ID ||
            ' is due on ' || rec.DUE_DATE
        );
    END LOOP;
END;
/