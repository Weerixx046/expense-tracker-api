const transactionService = require('../src/services/transactionService');

describe('Transaction Service - Validation',()=>{
    //createTransaction
    // if amount is negative number or string type or zero
    test.each([-50, 0, '500'])('createTransaction should reject invalid amount (%p) with 400',async(invalidAmount)=>{
        await expect(
            transactionService.createTransaction({
                type:'expense',
                amount : invalidAmount,  //<----------
                transaction_date : '2026-12-19'
            },'fake-user-id')
        ).rejects.toMatchObject({statusCode : 400});
    });

    test('createTransaction should reject invalid type  with 400',async()=>{
        await expect(
            transactionService.createTransaction({
                type:'transfer', //<---------- 
                amount : 50,
                transaction_date : '2026-12-19'
            },'fake-user-id')
        ).rejects.toMatchObject({statusCode : 400});
    });

    test('createTransaction should reject invalid transaction_date with 400',async()=>{
        await expect(
            transactionService.createTransaction({
                type:'expense',
                amount : 50,
                transaction_date : '19-12-2026'
            },'fake-user-id')
        ).rejects.toMatchObject({statusCode : 400});
    });


    //updateTransaction
    test.each([-50, 0, '500'])('updateTransaction should reject invalid amount (%p) with 400',async(invalidAmount)=>{
        await expect(
            transactionService.updateTransaction('fake-category-id',{
                type:'expense',
                amount : invalidAmount,  //<----------
                transaction_date : '2026-12-19'
            },'fake-user-id')
        ).rejects.toMatchObject({statusCode : 400});
    });

    //searchTransaction
    test('searchTransaction should reject invalid type with 400',async()=>{
        await expect(
            transactionService.searchTransactions({type : 'transfer'},'fake-user-id')
        ).rejects.toMatchObject({statusCode : 400});
    });
    test('searchTransaction should reject invalid date format with 400 ',async()=>{
        const invalid_date_format = '19-12-2026';
        await expect(
            transactionService.searchTransactions({
                start_date : invalid_date_format,
                end_date : invalid_date_format
            },'fake-user-id')
        ).rejects.toMatchObject({statusCode : 400});
    });

    //monthlySummary
    test.each([0,13])('monthlySummary should reject invalid month (%p) with 400',async(invalidMonth)=>{
        await expect(
            transactionService.monthySummary({month : invalidMonth},'fake-user-id')
        ).rejects.toMatchObject({statusCode : 400});
    }); 
    test.each([26,9999])('monthlySummary should reject invalid year (%p) with 400',async(invalidYear)=>{
        await expect(
            transactionService.monthySummary({year : invalidYear},'fake-user-id')
        ).rejects.toMatchObject({statusCode : 400});
    })
    
});