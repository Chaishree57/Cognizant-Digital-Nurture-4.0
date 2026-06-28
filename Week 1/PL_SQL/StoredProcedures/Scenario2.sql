CREATE OR REPLACE PROCEDURE UpdateEmployeeBonus(
    p_department IN VARCHAR2,
    p_bonus_percentage IN NUMBER
)
AS
BEGIN
    UPDATE EMPLOYEES
    SET SALARY = SALARY +
                 (SALARY * p_bonus_percentage / 100)
    WHERE DEPARTMENT = p_department;

    COMMIT;

    DBMS_OUTPUT.PUT_LINE('Employee bonus updated successfully.');
END;
/