import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-4652 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEquipmentOrder = defineObject({
  apiName: "EquipmentOrder",
  displayName: "Equipment Order",
  pluralDisplayName: "Equipment Orders",
  description: "A purchase order for telecom or networking equipment placed by a counterparty.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderNumber: str(),
    placedAt: ts(),
    totalAmount: dbl(),
    isUrgent: bool(),
    requestedQuantity: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCounterpartyEntity = defineObject({
  apiName: "CounterpartyEntity",
  displayName: "Counterparty Entity",
  pluralDisplayName: "Counterparty Entitys",
  description: "A business entity that places or receives equipment orders, subject to diligence and sanctions screening.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    jurisdictionCode: str(),
    sanctionsScreenedAt: ts(),
    isSanctionsCleared: bool(),
    creditRating: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryVerification = defineObject({
  apiName: "RegulatoryVerification",
  displayName: "Regulatory Verification",
  pluralDisplayName: "Regulatory Verifications",
  description: "A verification record covering covered-manufacturer checks, sanctions screening, and jurisdictional compliance for an order.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verificationId: str(),
    completedAt: ts(),
    coveredManufacturerConfirmed: bool(),
    jurisdictionRiskScore: dbl(),
    verificationStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEquipmentDispatch = defineObject({
  apiName: "EquipmentDispatch",
  displayName: "Equipment Dispatch",
  pluralDisplayName: "Equipment Dispatchs",
  description: "A physical shipment record for dispatched telecom or networking equipment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trackingNumber: str(),
    dispatchedAt: ts(),
    shippedQuantity: int(),
    isDelivered: bool(),
    warehouseZone: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInvoiceSettlement = defineObject({
  apiName: "InvoiceSettlement",
  displayName: "Invoice Settlement",
  pluralDisplayName: "Invoice Settlements",
  description: "An invoice and settlement record tied to a dispatched order.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    invoiceNumber: str(),
    issuedAt: ts(),
    settledAmount: dbl(),
    isSettled: bool(),
    paymentDueDays: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyChainGovernor = defineObject({
  apiName: "SupplyChainGovernor",
  displayName: "Supply Chain Governor",
  pluralDisplayName: "Supply Chain Governors",
  description: "The governance actor that orchestrates order intake, verification, dispatch, and settlement workflows.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    governorId: str(),
    activatedAt: ts(),
    activePhase: str(),
    isHalted: bool(),
    processedOrderCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOrderPlacedByCounterparty = defineLink({
  apiName: "orderPlacedByCounterparty",
  one: {
    object: objEquipmentOrder,
    metadata: {
      apiName: "orders",
      displayName: "orders",
      pluralDisplayName: "orders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCounterpartyEntity,
    metadata: {
      apiName: "counterparty",
      displayName: "counterparty",
      pluralDisplayName: "counterparty",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderVerifiedByRegulation = defineLink({
  apiName: "orderVerifiedByRegulation",
  one: {
    object: objEquipmentOrder,
    metadata: {
      apiName: "verifications",
      displayName: "verifications",
      pluralDisplayName: "verifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryVerification,
    metadata: {
      apiName: "verification",
      displayName: "verification",
      pluralDisplayName: "verification",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderDispatchedAsShipment = defineLink({
  apiName: "orderDispatchedAsShipment",
  one: {
    object: objEquipmentOrder,
    metadata: {
      apiName: "dispatches",
      displayName: "dispatches",
      pluralDisplayName: "dispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentDispatch,
    metadata: {
      apiName: "dispatch",
      displayName: "dispatch",
      pluralDisplayName: "dispatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchInvoicedAsSettlement = defineLink({
  apiName: "dispatchInvoicedAsSettlement",
  one: {
    object: objEquipmentDispatch,
    metadata: {
      apiName: "settlements",
      displayName: "settlements",
      pluralDisplayName: "settlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInvoiceSettlement,
    metadata: {
      apiName: "dispatch",
      displayName: "dispatch",
      pluralDisplayName: "dispatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorOverseesOrder = defineLink({
  apiName: "governorOverseesOrder",
  one: {
    object: objSupplyChainGovernor,
    metadata: {
      apiName: "managedOrders",
      displayName: "managedOrders",
      pluralDisplayName: "managedOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEquipmentOrder,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIntakeEquipmentOrder = defineCreateObjectAction({
  objectType: objEquipmentOrder,
  apiName: "intake-equipment-order",
  displayName: "Intake Equipment Order",
  description: "Create a new equipment order record from counterparty request.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderNumber: reqStr(),
    placedAt: reqTs(),
    totalAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunRegulatoryVerification = defineCreateObjectAction({
  objectType: objRegulatoryVerification,
  apiName: "run-regulatory-verification",
  displayName: "Run Regulatory Verification",
  description: "Execute covered-manufacturer, sanctions, and jurisdiction checks for an order.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verificationId: reqStr(),
    completedAt: reqTs(),
    coveredManufacturerConfirmed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchEquipmentShipment = defineCreateObjectAction({
  objectType: objEquipmentDispatch,
  apiName: "dispatch-equipment-shipment",
  displayName: "Dispatch Equipment Shipment",
  description: "Create and initiate a physical dispatch record for approved equipment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackingNumber: reqStr(),
    dispatchedAt: reqTs(),
    shippedQuantity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleInvoiceRecord = defineCreateObjectAction({
  objectType: objInvoiceSettlement,
  apiName: "settle-invoice-record",
  displayName: "Settle Invoice Record",
  description: "Issue or update an invoice settlement against a dispatched order.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    invoiceNumber: reqStr(),
    issuedAt: reqTs(),
    settledAmount: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHaltSupplyChainGovernor = defineCreateObjectAction({
  objectType: objSupplyChainGovernor,
  apiName: "halt-supply-chain-governor",
  displayName: "Halt Supply Chain Governor",
  description: "Halt the governor to pause all in-flight order processing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    governorId: reqStr(),
    activatedAt: reqTs(),
    activePhase: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
