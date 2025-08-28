import {
  EventCreated,
  TicketPurchased,
  LevelUp,
  SpecialOfferMinted,
} from "../generated/EventTicketing/EventTicketing";
import {
  Event,
  Ticket,
  User,
} from "../generated/schema";
import { BigInt, Address } from "@graphprotocol/graph-ts";

export function handleEventCreated(event: EventCreated): void {
  let entity = new Event(event.params.eventId.toString());
  entity.eventId = event.params.eventId;
  entity.organizer = event.params.organizer;
  entity.soldTickets = BigInt.fromI32(0);
  entity.stakesClaimed = false;
  entity.stakeAmount = BigInt.fromI32(0);
  // The following fields do not exist in the new EventCreated event, so they must be removed.
  // entity.name = event.params.name;
  // entity.description = event.params.description;
  // entity.date = event.params.date;
  // entity.venue = event.params.venue;
  // entity.imageIPFS = event.params.imageIPFS;
  // entity.totalTickets = event.params.totalTickets;
  // entity.baseTicketPrice = event.params.baseTicketPrice;

  entity.save();
}

export function handleTicketPurchased(event: TicketPurchased): void {
  let entity = new Ticket(event.params.ticketId.toString());
  entity.ticketId = event.params.ticketId;
  entity.eventId = event.params.eventId;
  entity.ticketNumber = BigInt.fromI32(0);
  entity.owner = event.params.buyer;
  entity.pricePaid = event.params.price;

  let eventEntity = Event.load(event.params.eventId.toString());
  if (eventEntity) {
    eventEntity.soldTickets = eventEntity.soldTickets.plus(BigInt.fromI32(1));
    eventEntity.save();
  }
  
  entity.save();
}

export function handleLevelUp(event: LevelUp): void {
  let user = User.load(event.params.user.toHexString());
  if (user == null) {
    user = new User(event.params.user.toHexString());
    user.ticketsBought = BigInt.fromI32(0);
    user.specialOfferCount = BigInt.fromI32(0);
    user.userTickets = [];
  }
  user.level = levelEnumToString(event.params.level);
  user.save();
}

export function handleSpecialOfferMinted(event: SpecialOfferMinted): void {
  let user = User.load(event.params.user.toHexString());
  if (user == null) {
    user = new User(event.params.user.toHexString());
    user.ticketsBought = BigInt.fromI32(0);
    user.specialOfferCount = BigInt.fromI32(0);
    user.userTickets = [];
  }
  user.specialOfferCount = user.specialOfferCount.plus(BigInt.fromI32(1));
  user.save();
}

// Helper function to map enum to string
function levelEnumToString(level: i32): string {
  if (level === 1) return "Bronze";
  if (level === 2) return "Silver";
  if (level === 3) return "Gold";
  if (level === 4) return "Platinum";
  return "None";
}
