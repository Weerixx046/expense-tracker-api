const authService = require('../src/services/authService');

describe('Auth Service - Validation',()=>{
    //register
    test('register should reject name is " "(null) with 400 ',async()=>{
        await expect ( authService.register({
            name : "  ",
            email : "xxx@gmail.com",
            password : "123456"
            })
        ).rejects.toMatchObject({statusCode : 400});
    })
    test('register should reject invalid email format with 400',async()=>{
        await expect (
            authService.register({
                name : 'fake-name',
                email : 'not-a-email',
                password : 'fake-password'
            })
        ).rejects.toMatchObject({statusCode : 400});
    })
    test('register should reject invalid password (shorter than 6 latters) format with 400',async()=>{
        await expect (
            authService.register({
                name : 'fake-name',
                email : 'fake@email.com',
                password : '12345'
            })
        ).rejects.toMatchObject({statusCode : 400});
    })

    //log in 
    test('login should reject null email  with 400',async()=>{
        await expect (
            authService.login({
                email : '',
                plain_password : 'fake-password'
            })
        ).rejects.toMatchObject({statusCode : 400});
    })
    test('login should reject null password  with 400',async()=>{
        await expect (
            authService.login({
                email : 'fake@email.com',
                plain_password : ''
            })
        ).rejects.toMatchObject({statusCode : 400});
    })
})