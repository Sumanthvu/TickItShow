import {
  assert,
  describe,
  test,
  clearStore,
  beforeAll,
  afterAll
} from "matchstick-as/assembly/index"
import { Address } from "@graphprotocol/graph-ts"
import { GreeterCreated } from "../generated/schema"
import { GreeterCreated as GreeterCreatedEvent } from "../generated/EventTicketing/EventTicketing"
import { handleGreeterCreated } from "../src/event-ticketing"
import { createGreeterCreatedEvent } from "./event-ticketing-utils"

// Tests structure (matchstick-as >=0.5.0)
// https://thegraph.com/docs/en/subgraphs/developing/creating/unit-testing-framework/#tests-structure

describe("Describe entity assertions", () => {
  beforeAll(() => {
    let greeterAddress = Address.fromString(
      "0x0000000000000000000000000000000000000001"
    )
    let message = "Example string value"
    let newGreeterCreatedEvent = createGreeterCreatedEvent(
      greeterAddress,
      message
    )
    handleGreeterCreated(newGreeterCreatedEvent)
  })

  afterAll(() => {
    clearStore()
  })

  // For more test scenarios, see:
  // https://thegraph.com/docs/en/subgraphs/developing/creating/unit-testing-framework/#write-a-unit-test

  test("GreeterCreated created and stored", () => {
    assert.entityCount("GreeterCreated", 1)

    // 0xa16081f360e3847006db660bae1c6d1b2e17ec2a is the default address used in newMockEvent() function
    assert.fieldEquals(
      "GreeterCreated",
      "0xa16081f360e3847006db660bae1c6d1b2e17ec2a-1",
      "greeterAddress",
      "0x0000000000000000000000000000000000000001"
    )
    assert.fieldEquals(
      "GreeterCreated",
      "0xa16081f360e3847006db660bae1c6d1b2e17ec2a-1",
      "message",
      "Example string value"
    )

    // More assert options:
    // https://thegraph.com/docs/en/subgraphs/developing/creating/unit-testing-framework/#asserts
  })
})
