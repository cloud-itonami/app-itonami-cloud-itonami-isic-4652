export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4652" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-465-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.telecomequipmentwholesale" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4652" as const;
export const ONTOLOGY_DISPLAY_NAME = "Telecom Equipment Wholesale Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4652 wholesale of electronic and telecommunications equipment and parts, covering order intake, regulatory verification, dispatch, and invoice settlement." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/telecom-equipment-wholesale-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EquipmentOrder": "entityId",
  "CounterpartyEntity": "entityId",
  "RegulatoryVerification": "entityId",
  "EquipmentDispatch": "entityId",
  "InvoiceSettlement": "entityId",
  "SupplyChainGovernor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "intake-equipment-order": {
    "objectType": "EquipmentOrder",
    "primaryKey": "entityId"
  },
  "run-regulatory-verification": {
    "objectType": "RegulatoryVerification",
    "primaryKey": "entityId"
  },
  "dispatch-equipment-shipment": {
    "objectType": "EquipmentDispatch",
    "primaryKey": "entityId"
  },
  "settle-invoice-record": {
    "objectType": "InvoiceSettlement",
    "primaryKey": "entityId"
  },
  "halt-supply-chain-governor": {
    "objectType": "SupplyChainGovernor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
