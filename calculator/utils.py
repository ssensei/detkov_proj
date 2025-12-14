from math import pow

def calculate_mortgage(amount, down, rate, years, pay_type):
    loan = amount - down
    months = years * 12
    monthly_rate = rate / 12 / 100

    amort = []
    total_payment = 0
    total_interest = 0

    if pay_type == "annuity":
        k = (monthly_rate * pow(1 + monthly_rate, months)) / (pow(1 + monthly_rate, months) - 1)
        monthly = loan * k

        balance = loan
        for m in range(1, 37):
            interest = balance * monthly_rate
            principal = monthly - interest
            balance -= principal

            amort.append({
                "month": m,
                "payment": round(monthly, 2),
                "interest": round(interest, 2),
                "principal": round(principal, 2),
                "balance": round(balance, 2),
            })

        total_payment = monthly * months
        total_interest = total_payment - loan

    else:
        principal = loan / months
        balance = loan

        for m in range(1, 37):
            interest = balance * monthly_rate
            payment = principal + interest
            balance -= principal

            amort.append({
                "month": m,
                "payment": round(payment, 2),
                "interest": round(interest, 2),
                "principal": round(principal, 2),
                "balance": round(balance, 2),
            })

            total_payment += payment
            total_interest += interest

        monthly = amort[0]["payment"]

    return {
        "loan_amount": round(loan, 2),
        "monthly_payment": round(monthly, 2),
        "total_payment": round(total_payment, 2),
        "total_interest": round(total_interest, 2),
        "amortization": amort,
    }