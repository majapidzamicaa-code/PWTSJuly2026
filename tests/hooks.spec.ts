import {test} from "@playwright/test"

test.beforeEach(async()=>{
    console.log("Before Each")
})

test.afterEach(async()=>{
    console.log("After Each")
})

test.beforeAll(async()=>{
    console.log("Before All")
})

test.afterAll(async()=>{
    console.log("After All")
})

test("Test1", async()=>{
    console.log("Test1")
})

test("Test2", async()=>{
    console.log("Test2")
})

test("Test3", async()=>{
    console.log("Test3")
})