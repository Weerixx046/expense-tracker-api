const categoryService = require('../src/services/categoryService');

describe('Category Service - Validation',()=>{
    //createCategory
    test('CreateCategory should reject name is null with 400',async()=>{
        await expect(
            categoryService.createCategory('fake-category-id',{
                name : "",
                type : "expense"
            },'fake-user-id')
        ).rejects.toMatchObject({statusCode : 400});
    })
    test('CreateCategory should reject invalid type with 400',async()=>{
        await expect(
            categoryService.createCategory('fake-category-id',{
                name : "fake-name",
                type : "saving"
            },'fake-user-id')
        ).rejects.toMatchObject({statusCode : 400});
    })

    //updateCategory
    test('UpdadateCategory should reject name is null with 400',async()=>{
        await expect(
            categoryService.updateCategory('fake-category-id',{
                name : "",
                type : "expense"
            },'fake-user-id')
        ).rejects.toMatchObject({statusCode : 400});
    })
    test('UpdadateCategory should reject invalid type with 400',async()=>{
        await expect(
            categoryService.updateCategory('fake-category-id',{
                name : "fake-name",
                type : "saving"
            },'fake-user-id')
        ).rejects.toMatchObject({statusCode : 400});
    })
})