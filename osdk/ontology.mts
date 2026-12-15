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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-5221 under ADR-2608130100 and ADR-0093.",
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

export const objTollRoadSegment = defineObject({
  apiName: "TollRoadSegment",
  displayName: "Toll Road Segment",
  pluralDisplayName: "Toll Road Segments",
  description: "A managed stretch of highway or toll road under the operator's safety-scope authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    segmentCode: str(),
    lengthKm: dbl(),
    speedLimitKph: int(),
    isGantryEquipped: bool(),
    lastInspectionAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBusTerminal = defineObject({
  apiName: "BusTerminal",
  displayName: "Bus Terminal",
  pluralDisplayName: "Bus Terminals",
  description: "A bus terminal facility operated under the support operator's safety-certification scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    terminalCode: str(),
    bayCount: int(),
    dailyCapacity: int(),
    safetyCertExpiry: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRecoveryDispatch = defineObject({
  apiName: "RecoveryDispatch",
  displayName: "Recovery Dispatch",
  pluralDisplayName: "Recovery Dispatchs",
  description: "A vehicle-recovery or towing dispatch order issued to a field unit.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dispatchCode: str(),
    incidentId: str(),
    vehiclePlate: str(),
    estimatedEtaMin: int(),
    dispatchedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCarrierBooking = defineObject({
  apiName: "CarrierBooking",
  displayName: "Carrier Booking",
  pluralDisplayName: "Carrier Bookings",
  description: "A multi-carrier booking or reconciliation record for transport services rendered on behalf of carriers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bookingRef: str(),
    carrierName: str(),
    serviceType: str(),
    reconciledAmount: dbl(),
    settledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyIncident = defineObject({
  apiName: "SafetyIncident",
  displayName: "Safety Incident",
  pluralDisplayName: "Safety Incidents",
  description: "A recorded safety incident on a toll road, terminal, or during recovery operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentCode: str(),
    severityLevel: int(),
    reportedAt: ts(),
    isResolved: bool(),
    affectedLanes: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRoboticsInspection = defineObject({
  apiName: "RoboticsInspection",
  displayName: "Robotics Inspection",
  pluralDisplayName: "Robotics Inspections",
  description: "An automated lane, toll-gantry, or terminal inspection performed by robotic units.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionId: str(),
    robotUnitId: str(),
    defectCount: int(),
    completedAt: ts(),
    passRate: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSegmentHasIncident = defineLink({
  apiName: "segmentHasIncident",
  one: {
    object: objTollRoadSegment,
    metadata: {
      apiName: "incidents",
      displayName: "incidents",
      pluralDisplayName: "incidents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyIncident,
    metadata: {
      apiName: "roadSegment",
      displayName: "roadSegment",
      pluralDisplayName: "roadSegment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTerminalHostsBooking = defineLink({
  apiName: "terminalHostsBooking",
  one: {
    object: objBusTerminal,
    metadata: {
      apiName: "bookings",
      displayName: "bookings",
      pluralDisplayName: "bookings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCarrierBooking,
    metadata: {
      apiName: "hostTerminal",
      displayName: "hostTerminal",
      pluralDisplayName: "hostTerminal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIncidentTriggersDispatch = defineLink({
  apiName: "incidentTriggersDispatch",
  one: {
    object: objSafetyIncident,
    metadata: {
      apiName: "dispatches",
      displayName: "dispatches",
      pluralDisplayName: "dispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRecoveryDispatch,
    metadata: {
      apiName: "originatingIncident",
      displayName: "originatingIncident",
      pluralDisplayName: "originatingIncident",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSegmentInspectedBy = defineLink({
  apiName: "segmentInspectedBy",
  one: {
    object: objTollRoadSegment,
    metadata: {
      apiName: "inspections",
      displayName: "inspections",
      pluralDisplayName: "inspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRoboticsInspection,
    metadata: {
      apiName: "inspectedSegment",
      displayName: "inspectedSegment",
      pluralDisplayName: "inspectedSegment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBookingCoversRecovery = defineLink({
  apiName: "bookingCoversRecovery",
  one: {
    object: objCarrierBooking,
    metadata: {
      apiName: "recoveryOrders",
      displayName: "recoveryOrders",
      pluralDisplayName: "recoveryOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRecoveryDispatch,
    metadata: {
      apiName: "coveredBooking",
      displayName: "coveredBooking",
      pluralDisplayName: "coveredBooking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionReportSafetyIncident = defineCreateObjectAction({
  objectType: objSafetyIncident,
  apiName: "report-safety-incident",
  displayName: "Report Safety Incident",
  description: "Create a new safety incident record from the BPMN report-incident process, assigning severity via the DMN decision table.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentCode: reqStr(),
    severityLevel: reqInt(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRecoveryUnit = defineCreateObjectAction({
  objectType: objRecoveryDispatch,
  apiName: "dispatch-recovery-unit",
  displayName: "Dispatch Recovery Unit",
  description: "Issue a vehicle-recovery dispatch order linked to an open safety incident, validating recovery-capacity preconditions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dispatchCode: reqStr(),
    incidentId: reqStr(),
    vehiclePlate: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteRoboticsInspection = defineCreateObjectAction({
  objectType: objRoboticsInspection,
  apiName: "complete-robotics-inspection",
  displayName: "Complete Robotics Inspection",
  description: "Finalize a robotics inspection run, recording defect counts and pass rate against the inspected segment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionId: reqStr(),
    robotUnitId: reqStr(),
    defectCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleCarrierBooking = defineCreateObjectAction({
  objectType: objCarrierBooking,
  apiName: "settle-carrier-booking",
  displayName: "Settle Carrier Booking",
  description: "Mark a carrier booking as financially settled, recording the reconciled amount and settlement timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    bookingRef: reqStr(),
    carrierName: reqStr(),
    serviceType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewTerminalCertification = defineCreateObjectAction({
  objectType: objBusTerminal,
  apiName: "renew-terminal-certification",
  displayName: "Renew Terminal Certification",
  description: "Update the safety certification expiry date for a bus terminal following a successful audit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    terminalCode: reqStr(),
    bayCount: reqInt(),
    dailyCapacity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
