export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-5221" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-522-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.landtransportsupportops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic5221" as const;
export const ONTOLOGY_DISPLAY_NAME = "Land Transport Support Operations" as const;
export const ONTOLOGY_SUMMARY = "Ontology for toll-road/highway operation, bus terminal management, and vehicle-recovery dispatch services incidental to land transportation (ISIC Rev.5 5221)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/land-transport-support-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "TollRoadSegment": "entityId",
  "BusTerminal": "entityId",
  "RecoveryDispatch": "entityId",
  "CarrierBooking": "entityId",
  "SafetyIncident": "entityId",
  "RoboticsInspection": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "report-safety-incident": {
    "objectType": "SafetyIncident",
    "primaryKey": "entityId"
  },
  "dispatch-recovery-unit": {
    "objectType": "RecoveryDispatch",
    "primaryKey": "entityId"
  },
  "complete-robotics-inspection": {
    "objectType": "RoboticsInspection",
    "primaryKey": "entityId"
  },
  "settle-carrier-booking": {
    "objectType": "CarrierBooking",
    "primaryKey": "entityId"
  },
  "renew-terminal-certification": {
    "objectType": "BusTerminal",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
