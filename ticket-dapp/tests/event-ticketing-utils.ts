import { newMockEvent } from "matchstick-as"
import { ethereum, Address } from "@graphprotocol/graph-ts"
import { GreeterCreated } from "../generated/EventTicketing/EventTicketing"

export function createGreeterCreatedEvent(
  greeterAddress: Address,
  message: string
): GreeterCreated {
  let greeterCreatedEvent = changetype<GreeterCreated>(newMockEvent())

  greeterCreatedEvent.parameters = new Array()

  greeterCreatedEvent.parameters.push(
    new ethereum.EventParam(
      "greeterAddress",
      ethereum.Value.fromAddress(greeterAddress)
    )
  )
  greeterCreatedEvent.parameters.push(
    new ethereum.EventParam("message", ethereum.Value.fromString(message))
  )

  return greeterCreatedEvent
}
