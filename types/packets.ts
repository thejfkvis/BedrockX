/* 
This was Auto generated from protocol.json and the Generator isnt perfect!
If you find a Bug Please create an issue or a Pr to fix it
*/
export type UUID = string
export interface NBT { [k: string]: unknown }
export interface MapInfo { [k: string]: unknown }

export type ProtocolString = string;
export type ByteArray = Uint8Array;
export type ConnectionRequest = {
  Identity: Uint8Array;
  Client: Uint8Array;
};
export type ActorDataBoundingBoxComponent = {
  ActorDataBoundingBox: number[];
};
export type ActorDataFlagComponent = {
  ActorFlagBitsetData: number[];
};
export type ActorLinkTypeEnum = "None" | "Riding" | "Passenger";
export type ActorLink = {
  TargetA: ActorUniqueID;
  TargetB: ActorUniqueID;
  Type: ActorLinkTypeEnum;
  Immediate: boolean;
  PassengerInitiated: boolean;
  VehicleAngularVelocity: number;
};
export type ActorRuntimeID = bigint;
export type ActorUniqueID = bigint;
export type AdventureSettings = {
  NoPvM: boolean;
  NoMvP: boolean;
  ImmutableWorld: boolean;
  ShowNameTags: boolean;
  AutoJump: boolean;
};
export type AgentCapabilities = {
  CanModifyBlocks: boolean | undefined;
};
export type PersonaAnimatedTextureTypeEnum = "None" | "Face" | "Body32x32" | "Body128x128";
export type PersonaAnimationExpressionEnum = "Linear" | "Blinking";
export type AnimatedImageData = {
  SkinImage: SkinImage;
  AnimatedTextureType: PersonaAnimatedTextureTypeEnum;
  Frames: number;
  AnimationExpression: PersonaAnimationExpressionEnum;
};
export type SharedTypesLegacyArmorSlotEnum = "Head" | "Torso" | "Legs" | "Feet" | "Body";
export type ArmorSlotAndDamagePair = {
  ArmorSlot: SharedTypesLegacyArmorSlotEnum;
  Damage: number;
};
export type ArrowDataPayload = {
  ArrowEndLocation: Vec3 | undefined;
  ArrowHeadLength: number | undefined;
  ArrowHeadRadius: number | undefined;
  NumSegments: number | undefined;
};
export type AttributeData = {
  MinValue: number;
  MaxValue: number;
  CurrentValue: number;
  DefaultMinValue: number;
  DefaultMaxValue: number;
  DefaultValue: number;
  Name: ProtocolString;
  Modifiers: AttributeModifier[];
};
export type AttributeLayerSyncPacketDataRemoveEnvironmentAttributesData = {
  AttributeLayerName: ProtocolString;
  AttributeLayerDimension: DimensionType;
  Attributes: ProtocolString[];
};
export type AttributeLayerSyncPacketDataUpdateAttributeLayersData = {
  AttributeLayers: EASAttributeLayerData[];
};
export type AttributeLayerSyncPacketDataUpdateAttributeLayerSettingsData = {
  AttributeLayerName: ProtocolString;
  AttributeLayerDimension: DimensionType;
  AttributesLayerSettings: EASAttributeLayerSettings;
};
export type AttributeLayerSyncPacketDataUpdateEnvironmentAttributesData = {
  AttributeLayerName: ProtocolString;
  AttributeLayerDimension: DimensionType;
  Attributes: EASEnvironmentAttributeData[];
};
export type AttributeModifier = {
  Id: ProtocolString;
  Name: ProtocolString;
  Amount: number;
  Operation: number;
  Operand: number;
  IsSerializable: boolean;
};
export type AudioContentRegistrationEntry = {
  AudioContentID: ProtocolString;
  SharedMetadata: AudioSignedAudioContent;
  ServerContent: AudioSignedAudioContent;
  PlaybackContent: AudioSignedAudioContent;
};
export type AudioSignedAudioContent = {
  CompactJWT: ProtocolString;
};
export type AvailableCommandsPacketPayloadChainedSubcommandData = {
  Name: ProtocolString;
  SubCommandValues: AvailableCommandsPacketPayloadChainedSubcommandRelationship[];
};
export type AvailableCommandsPacketPayloadChainedSubcommandRelationship = {
  SubCommandFirstValue: number;
  SubCommandSecondValue: number;
};
export type CommandPermissionLevelStringEnum = "Any" | "GameDirectors" | "Admin" | "Host" | "Owner" | "Internal";
export type AvailableCommandsPacketPayloadCommandData = {
  Name: ProtocolString;
  Description: ProtocolString;
  Flags: number;
  PermissionLevel: CommandPermissionLevelStringEnum;
  AliasEnum: number;
  CommandDataChainedSubcommandIndexes: number[];
  Overloads: AvailableCommandsPacketPayloadOverloadData[];
};
export type AvailableCommandsPacketPayloadConstrainedValueData = {
  EnumValueSymbol: number;
  EnumSymbol: number;
  ConstraintIndices: number[];
};
export type AvailableCommandsPacketPayloadEnumData = {
  Name: ProtocolString;
  Values: number[];
};
export type AvailableCommandsPacketPayloadOverloadData = {
  IsChaining: boolean;
  ParameterData: AvailableCommandsPacketPayloadParamData[];
};
export type AvailableCommandsPacketPayloadParamData = {
  Name: ProtocolString;
  ParseSymbol: number;
  IsOptional: boolean;
  Options: number;
};
export type AvailableCommandsPacketPayloadSoftEnumData = {
  EnumName: ProtocolString;
  EnumOptions: ProtocolString[];
};
export type BedrockDDUIDataStoreChange = {
  VariableName: ProtocolString;
  UpdateCount: number;
  TheNewVariableValue: "Double";
  _anon: number;
} | {
  VariableName: ProtocolString;
  UpdateCount: number;
  TheNewVariableValue: "Bool";
  _anon: boolean;
} | {
  VariableName: ProtocolString;
  UpdateCount: number;
  TheNewVariableValue: "String";
  _anon: string;
};
export type BedrockDDUIDataStoreRemoval = {
  VariableName: ProtocolString;
};
export type BedrockDDUIDataStoreUpdate = {
  VariableName: ProtocolString;
  Data: "Double";
  _anon: number;
  UpdateCount: number;
} | {
  VariableName: ProtocolString;
  Data: "Bool";
  _anon: boolean;
  UpdateCount: number;
} | {
  VariableName: ProtocolString;
  Data: "String";
  _anon: string;
  UpdateCount: number;
};
export type BedrockProfileWhiskerDiagnosticsScopeDataSummary = {
  Label: ProtocolString;
  Indentation: ProtocolString;
  TotalHighCostNS: bigint;
  TotalMidCostNS: bigint;
  TotalLowCostNS: bigint;
};
export type BedrockSafetyRedactableString = {
  Unredacted: ProtocolString;
  Redacted: ProtocolString | undefined;
};
export type BiomeCappedSurfaceData = {
  FloorBlocks: number[];
  CeilingBlocks: number[];
  SeaBlock: number | undefined;
  FoundationBlock: number | undefined;
  BeachBlock: number | undefined;
};
export type BiomeClimateData = {
  Temperature: number;
  Downfall: number;
  SnowAccumulationMin: number;
  SnowAccumulationMax: number;
};
export type BiomeConditionalTransformationData = {
  TransformsInto: BiomeWeightedData[];
  ConditionJson: number;
  MinPassingNeighbors: number;
};
export type BiomeConsolidatedFeatureData = {
  Scatter: BiomeScatterParamData;
  Feature: number;
  Identifier: number;
  Pass: number;
  CanUseInternalFeature: boolean;
};
export type BiomeConsolidatedFeaturesData = {
  Features: BiomeConsolidatedFeatureData[];
};
export type SharedTypesV12110RandomDistributionTypeEnum = "SingleValued" | "Uniform" | "Gaussian" | "InverseGaussian" | "FixedGrid" | "JitteredGrid" | "Triangle";
export type BiomeCoordinateData = {
  MinValueType: number;
  MinValue: number;
  MaxValueType: number;
  MaxValue: number;
  GridOffset: number;
  GridStepSize: number;
  Distribution: SharedTypesV12110RandomDistributionTypeEnum;
};
export type SharedTypesVillageTypeEnum = "Desert" | "Ice" | "Savanna" | "Taiga" | "Default";
export type BiomeDefinitionChunkGenData = {
  Climate: BiomeClimateData | undefined;
  ConsolidatedFeatures: BiomeConsolidatedFeaturesData | undefined;
  MountainParams: BiomeMountainParamsData | undefined;
  SurfaceMaterialAdjustments: BiomeSurfaceMaterialAdjustmentData | undefined;
  OverworldGenRules: BiomeOverworldGenRulesData | undefined;
  MultinoiseGenRules: BiomeMultinoiseGenRulesData | undefined;
  LegacyWorldGenRules: BiomeLegacyWorldGenRulesData | undefined;
  ReplacementBiomes: BiomeReplacementsData | undefined;
  VillageType: SharedTypesVillageTypeEnum | undefined;
  SurfaceBuilderData: BiomeSurfaceBuilderData | undefined;
  SubsurfaceBuilderData: BiomeSurfaceBuilderData | undefined;
};
export type BiomeDefinitionData = {
  Id: number;
  Temperature: number;
  Downfall: number;
  FoliageSnow: number;
  Depth: number;
  Scale: number;
  MapWaterColorARGB: number;
  Rain: boolean;
  Tags: BiomeTagsData | undefined;
  ChunkGenData: BiomeDefinitionChunkGenData | undefined;
};
export type BiomeElementData = {
  NoiseFreqScale: number;
  NoiseLowerBound: number;
  NoiseUpperBound: number;
  HeightMinType: number;
  HeightMin: number;
  HeightMaxType: number;
  HeightMax: number;
  AdjustedMaterials: BiomeSurfaceMaterialData;
};
export type BiomeLegacyWorldGenRulesData = {
  LegacyPreHillsEdge: BiomeConditionalTransformationData[];
};
export type BiomeMesaSurfaceData = {
  ClayMaterial: number;
  HardClayMaterial: number;
  BrycePillars: boolean;
  HasForest: boolean;
};
export type BiomeMountainParamsData = {
  SteepBlock: number;
  NorthSlopes: boolean;
  SouthSlopes: boolean;
  WestSlopes: boolean;
  EastSlopes: boolean;
  TopSlideEnabled: boolean;
};
export type BiomeMultinoiseGenRulesData = {
  Temperature: number;
  Humidity: number;
  Altitude: number;
  Weirdness: number;
  Weight: number;
};
export type BiomeNoiseGradientSurfaceData = {
  NonReplaceableBlocks: number[];
  GradientBlocks: SerializedNoiseBlockSpecifier[];
  Noise: SharedTypesV12630NoiseDescriptor;
};
export type BiomeOverworldGenRulesData = {
  HillsTransformations: BiomeWeightedData[];
  MutateTransformations: BiomeWeightedData[];
  RiverTransformations: BiomeWeightedData[];
  ShoreTransformations: BiomeWeightedData[];
  PreHillsEdge: BiomeConditionalTransformationData[];
  PostShoreEdge: BiomeConditionalTransformationData[];
  Climate: BiomeWeightedTemperatureData[];
};
export type BiomeReplacementData = {
  ReplacementBiome: number;
  Dimension: number;
  TargetBiomes: number[];
  Amount: number;
  NoiseFrequencyScale: number;
  ReplacementIndex: number;
};
export type BiomeReplacementsData = {
  BiomeReplacements: BiomeReplacementData[];
};
export type SharedTypesV12110CoordinateEvaluationOrderEnum = "XYZ" | "XZY" | "YXZ" | "YZX" | "ZXY" | "ZYX";
export type BiomeScatterParamData = {
  Coordinates: BiomeCoordinateData[];
  EvalOrder: SharedTypesV12110CoordinateEvaluationOrderEnum;
  ChancePercentType: number;
  ChancePercent: number;
  ChanceNumerator: number;
  ChanceDenominator: number;
  IterationsType: number;
  Iterations: number;
};
export type BiomeStringList = {
  Strings: ProtocolString[];
};
export type BiomeSurfaceBuilderData = {
  SurfaceMaterials: BiomeSurfaceMaterialData | undefined;
  HasDefaultOverworldSurface: boolean;
  HasSwampSurface: boolean;
  HasFrozenOceanSurface: boolean;
  HasTheEndSurface: boolean;
  MesaSurface: BiomeMesaSurfaceData | undefined;
  CappedSurface: BiomeCappedSurfaceData | undefined;
  NoiseGradientSurface: BiomeNoiseGradientSurfaceData | undefined;
};
export type BiomeSurfaceMaterialAdjustmentData = {
  Adjustments: BiomeElementData[];
};
export type BiomeSurfaceMaterialData = {
  TopBlock: number;
  MidBlock: number;
  SeaFloorBlock: number;
  FoundationBlock: number;
  SeaBlock: number;
  SeaFloorDepth: number;
};
export type BiomeTagsData = {
  Tags: number[];
};
export type BiomeWeightedData = {
  BiomeIdentifier: number;
  Weight: number;
};
export type BiomeWeightedTemperatureData = {
  Temperature: number;
  Weight: number;
};
export type BlockPos = {
  X: number;
  Y: number;
  Z: number;
};
export type BookEditActionAddPage = {
  PageIndex: number;
  PageText: ProtocolString;
  PhotoName: ProtocolString;
};
export type BookEditActionDeletePage = {
  PageIndex: number;
};
export type BookEditActionFinalize = {
  Title: ProtocolString;
  Author: ProtocolString;
  XUID: ProtocolString;
};
export type BookEditActionReplacePage = {
  PageIndex: number;
  PageText: ProtocolString;
  PhotoName: ProtocolString;
};
export type BookEditActionSwapPages = {
  PageIndex: number;
  SwapWithIndex: number;
};
export type BoxDataPayload = {
  BoxBound: Vec3;
};
export type ByteTag = {
  Data: number;
};
export type CameraAimAssistActorPriorityPriorityData = {
  PresetIndex: number;
  CategoryIndex: number;
  ActorIndex: number;
  PriorityValue: number;
};
export type CameraInstructionData = {
  Set: CameraInstructionOptionsSetInstruction | undefined;
  Clear: boolean | undefined;
  Fade: CameraInstructionOptionsFadeInstruction | undefined;
  Target: CameraInstructionOptionsTargetInstruction | undefined;
  RemoveTarget: boolean | undefined;
  FieldOfView: CameraInstructionOptionsFovInstruction | undefined;
  Spline: CameraInstructionOptionsSplineInstruction | undefined;
  AttachToEntity: CameraInstructionOptionsAttachToEntityInstruction | undefined;
  DetachFromEntity: boolean | undefined;
};
export type CameraInstructionOptionsAttachToEntityInstruction = {
  EntityActorID: bigint;
};
export type CameraInstructionOptionsFadeInstruction = {
  Time: CameraInstructionOptionsFadeInstructionTimeOption | undefined;
  Color: CameraInstructionOptionsFadeInstructionColorOption | undefined;
};
export type CameraInstructionOptionsFadeInstructionColorOption = {
  Red: number;
  Green: number;
  Blue: number;
};
export type CameraInstructionOptionsFadeInstructionTimeOption = {
  FadeInTime: number;
  HoldTime: number;
  FadeOutTime: number;
};
export type EasingTypeStringEnum = "linear" | "spring" | "in_quad" | "out_quad" | "in_out_quad" | "in_cubic" | "out_cubic" | "in_out_cubic" | "in_quart" | "out_quart" | "in_out_quart" | "in_quint" | "out_quint" | "in_out_quint" | "in_sine" | "out_sine" | "in_out_sine" | "in_expo" | "out_expo" | "in_out_expo" | "in_circ" | "out_circ" | "in_out_circ" | "in_bounce" | "out_bounce" | "in_out_bounce" | "in_back" | "out_back" | "in_out_back" | "in_elastic" | "out_elastic" | "in_out_elastic";
export type CameraInstructionOptionsFovInstruction = {
  FieldOfView: number;
  FOVEaseTime: number;
  FOVEaseType: EasingTypeStringEnum;
  FieldOfViewClear: boolean;
};
export type CameraInstructionOptionsSetInstruction = {
  Preset: number;
  Ease: CameraInstructionOptionsSetInstructionEaseOption | undefined;
  Pos: CameraInstructionOptionsSetInstructionPosOption | undefined;
  Rot: CameraInstructionOptionsSetInstructionRotOption | undefined;
  Facing: CameraInstructionOptionsSetInstructionFacingOption | undefined;
  ViewOffset: CameraInstructionOptionsSetInstructionViewOffsetOption | undefined;
  EntityOffset: CameraInstructionOptionsSetInstructionEntityOffsetOption | undefined;
  Default: boolean | undefined;
  RemoveIgnoreStartingValuesComponent: boolean;
};
export type CameraInstructionOptionsSetInstructionEaseOption = {
  Type: number;
  Time: number;
};
export type CameraInstructionOptionsSetInstructionEntityOffsetOption = {
  EntityOffsetX: number;
  EntityOffsetY: number;
  EntityOffsetZ: number;
};
export type CameraInstructionOptionsSetInstructionFacingOption = {
  Pos: Vec3;
};
export type CameraInstructionOptionsSetInstructionPosOption = {
  Pos: Vec3;
};
export type CameraInstructionOptionsSetInstructionRotOption = {
  X: number;
  Y: number;
};
export type CameraInstructionOptionsSetInstructionViewOffsetOption = {
  X: number;
  Y: number;
};
export type CameraInstructionOptionsSplineInstruction = {
  TotalTime: number;
  Type: number;
  Curve: Vec3[];
  ProgressKeyFrames: CameraInstructionOptionsSplineInstructionSplineProgressOption[];
  RotationOption: CameraInstructionOptionsSplineInstructionSplineRotationOption[];
  SplineIdentifier: ProtocolString;
  LoadFromJson: boolean;
};
export type CameraInstructionOptionsSplineInstructionSplineProgressOption = {
  KeyFrameValue: number;
  KeyFrameTime: number;
  KeyFrameEasingFunc: EasingTypeStringEnum;
};
export type CameraInstructionOptionsSplineInstructionSplineRotationOption = {
  KeyFrameValue: Vec3;
  KeyFrameTime: number;
  KeyFrameEasingFunc: EasingTypeStringEnum;
};
export type CameraInstructionOptionsTargetInstruction = {
  TargetCenterOffset: Vec3 | undefined;
  TargetActorID: bigint;
};
export type CameraPresetsData = {
  Presets: SharedTypesV12650CameraPreset[];
};
export type CerealizerExperimentsAnonExperimentToggle = {
  Name: ProtocolString;
  Enabled: boolean;
};
export type CerealizerNetworkItemInstanceDescriptorSerializedData = {
  Id: number;
  StackSize: number;
  AuxValue: number;
  BlockRuntimeId: number;
  UserDataBuffer: ProtocolString;
};
export type CerealizerNetworkItemStackDescriptorSerializedData = {
  Id: number;
  StackSize: number;
  AuxValue: number;
  NetIdVariant: number | undefined;
  BlockRuntimeId: number;
  UserDataBuffer: ProtocolString;
};
export type CerealizerRecipeIngredientSerializedData = {
  Descriptor: {
  key: ProtocolString;
  value: ProtocolString;
}[];
  AuxValue: number;
  StackSize: number;
};
export type RecipeUnlockingRequirementUnlockingContextEnum = "None" | "AlwaysUnlocked" | "PlayerInWater" | "PlayerHasManyItems";
export type CerealizerRecipeUnlockingRequirementSerializedData = {
  UnlockingContext: RecipeUnlockingRequirementUnlockingContextEnum;
  UnlockingIngredients: CerealizerRecipeIngredientSerializedData[] | undefined;
};
export type ScorePacketEntryActionStringEnum = "Remove" | "ChangePlayer" | "ChangeEntity" | "ChangeFakePlayer";
export type ChangeEntityScore = {
  Action: ScorePacketEntryActionStringEnum;
  ScoreboardId: ScoreboardId;
  ObjectiveName: ProtocolString;
  ScoreValue: number;
  ActorId: ActorUniqueID;
};
export type ChangeFakePlayerScore = {
  Action: ScorePacketEntryActionStringEnum;
  ScoreboardId: ScoreboardId;
  ObjectiveName: ProtocolString;
  ScoreValue: number;
  FakePlayerName: ProtocolString;
};
export type ChangePlayerScore = {
  Action: ScorePacketEntryActionStringEnum;
  ScoreboardId: ScoreboardId;
  ObjectiveName: ProtocolString;
  ScoreValue: number;
  PlayerUniqueId: PlayerScoreboardId;
};
export type ChatPacketPayloadChatFormatting = {
  NamePrefix: ProtocolString | undefined;
  NamePostfix: ProtocolString | undefined;
  MessagePrefix: ProtocolString | undefined;
  MessagePostfix: ProtocolString | undefined;
};
export type ChatPacketPayloadSignedChat = {
  KeyId: ProtocolString;
  SenderId: ProtocolString;
  MessageId: ProtocolString;
  ScanText: ProtocolString;
  RedactedText: ProtocolString;
  AuthorName: ProtocolString;
  Signature: ProtocolString;
};
export type ChunkPos = {
  X: number;
  Z: number;
};
export type ClientboundDebugRendererPacketPayloadDebugMarkerData = {
  Text: ProtocolString;
  Position: Vec3;
  Color: MceColor;
  Duration: bigint;
};
export type CommandBlockUpdatePacketPayloadBlockCommandData = {
  BlockPosition: BlockPos;
  CommandBlockMode: number;
  RedstoneMode: boolean;
  IsConditional: boolean;
};
export type CommandBlockUpdatePacketPayloadEntityCommandTarget = {
  TargetRuntimeID: ActorRuntimeID;
};
export type CommandOriginTypeStringEnum = "Player" | "CommandBlock" | "MinecartCommandBlock" | "DevConsole" | "Test" | "AutomationPlayer" | "ClientAutomation" | "DedicatedServer" | "Entity" | "Virtual" | "GameArgument" | "EntityServer" | "Precompiled" | "GameDirectorEntityServer" | "Scripting" | "ExecuteContext";
export type CommandOriginData = {
  Type: CommandOriginTypeStringEnum;
  UUID: MceUUID;
  RequestId: ProtocolString;
  PlayerId: bigint;
};
export type CommandOutputTypeStringEnum = "None" | "LastOutput" | "Silent" | "AllOutput" | "DataSet";
export type CommandOutputData = {
  OutputType: CommandOutputTypeStringEnum;
  SuccessCount: number;
  OutputMessages: CommandOutputMessage[];
  DataSet: ProtocolString | undefined;
};
export type CommandOutputMessage = {
  MessageID: ProtocolString;
  Successful: boolean;
  Parameters: ProtocolString[];
  RawMessage: ProtocolString | undefined;
};
export type ConeDataPayload = {
  Radii: Vec2;
  Height: number;
  NumSegments: number;
};
export type ContainerMixDataEntry = {
  FromItemId: number;
  ReagentItemId: number;
  ToItemId: number;
};
export type ContentIdentity = {
  Identity: ProtocolString;
};
export type SharedTypesCreativeItemCategoryEnum = "All" | "Construction" | "Nature" | "Equipment" | "Items" | "ItemCommandOnly" | "Undefined";
export type CreativeGroupInfoPayload = {
  CreativeCategory: SharedTypesCreativeItemCategoryEnum;
  Name: ProtocolString;
  GroupIconItem: CerealizerNetworkItemInstanceDescriptorSerializedData;
};
export type CreativeItemEntryPayload = {
  CreativeNetId: TypedServerNetIdStructCreativeItemNetIdTag;
  ItemInstance: CerealizerNetworkItemInstanceDescriptorSerializedData;
  GroupIndex: number;
};
export type CylinderDataPayload = {
  RadiusX: Vec2;
  RadiusZ: Vec2;
  Height: number;
  NumSegments: number;
};
export type DataItemTypeEnum = "Byte" | "Short" | "Int" | "Float" | "String" | "CompoundTag" | "Pos" | "Int64" | "Vec3";
export type DataItemBytePayload = {
  Type: DataItemTypeEnum;
  Value: number;
};
export type DataItemCompoundTagPayload = {
  Type: DataItemTypeEnum;
  Value: NBT;
};
export type DataItemEntry = {
  ID: number;
  Payload: "DataItemBytePayload";
  Type: DataItemTypeEnum;
  Value: number;
} | {
  ID: number;
  Payload: "DataItemShortPayload";
  Type: DataItemTypeEnum;
  Value: number;
} | {
  ID: number;
  Payload: "DataItemIntPayload";
  Type: DataItemTypeEnum;
  Value: number;
} | {
  ID: number;
  Payload: "DataItemFloatPayload";
  Type: DataItemTypeEnum;
  Value: number;
} | {
  ID: number;
  Payload: "DataItemStringPayload";
  Type: DataItemTypeEnum;
  Value: ProtocolString;
} | {
  ID: number;
  Payload: "DataItemCompoundTagPayload";
  Type: DataItemTypeEnum;
  Value: NBT;
} | {
  ID: number;
  Payload: "DataItemPosPayload";
  Type: DataItemTypeEnum;
  Value: BlockPos;
} | {
  ID: number;
  Payload: "DataItemInt64Payload";
  Type: DataItemTypeEnum;
  Value: bigint;
} | {
  ID: number;
  Payload: "DataItemVec3Payload";
  Type: DataItemTypeEnum;
  Value: Vec3;
};
export type DataItemFloatPayload = {
  Type: DataItemTypeEnum;
  Value: number;
};
export type DataItemInt64Payload = {
  Type: DataItemTypeEnum;
  Value: bigint;
};
export type DataItemIntPayload = {
  Type: DataItemTypeEnum;
  Value: number;
};
export type DataItemPosPayload = {
  Type: DataItemTypeEnum;
  Value: BlockPos;
};
export type DataItemShortPayload = {
  Type: DataItemTypeEnum;
  Value: number;
};
export type DataItemStringPayload = {
  Type: DataItemTypeEnum;
  Value: ProtocolString;
};
export type DataItemVec3Payload = {
  Type: DataItemTypeEnum;
  Value: Vec3;
};
export type GeneratorTypeEnum = "Legacy" | "Overworld" | "Flat" | "Nether" | "TheEnd" | "Void" | "Undefined";
export type DimensionDefinitionGroupDimensionDefinition = {
  MinimumY: number;
  HeightRange: number;
  GeneratorType: GeneratorTypeEnum;
  DimensionType: DimensionType;
  PackId: MceUUID;
  DefaultBiome: ProtocolString;
  CloudHeight: number;
  RenderClouds: boolean;
};
export type DimensionType = {
  Value: number;
};
export type DisconnectPacketMessages = {
  Message: ProtocolString;
  FilteredMessage: ProtocolString;
};
export type DoubleTag = {
  Data: number;
};
export type EASAttributeLayerData = {
  Name: ProtocolString;
  Dimension: DimensionType;
  Settings: EASAttributeLayerSettings;
  Attributes: EASEnvironmentAttributeData[];
};
export type EASAttributeLayerSettings = {
  Priority: number;
  Weight: number;
  Enabled: boolean;
  TransitionsPaused: boolean;
};
export type EASBoolAttributeOperationStringEnum = "OVERRIDE" | "ALPHA_BLEND" | "AND" | "NAND" | "OR" | "NOR" | "XOR" | "XNOR";
export type EASBoolAttributeData = {
  Value: boolean;
  Operation: EASBoolAttributeOperationStringEnum;
};
export type EASColorAttributeOperationStringEnum = "OVERRIDE" | "ALPHA_BLEND" | "ADD" | "SUBTRACT" | "MULTIPLY";
export type EASColorAttributeData = {
  Value: number[];
  Operation: EASColorAttributeOperationStringEnum;
};
export type EASConstantAttributeData = {
  Attribute: "BoolAttributeData";
  Value: boolean;
  Operation: EASBoolAttributeOperationStringEnum;
} | {
  Attribute: "FloatAttributeData";
  Value: number;
  Operation: EASFloatAttributeOperationStringEnum;
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
} | {
  Attribute: "ColorAttributeData";
  Value: number[];
  Operation: EASColorAttributeOperationStringEnum;
} | {
  Attribute: "StringAttributeData";
  Value: ProtocolString;
  Operation: EASStringAttributeOperationStringEnum;
};
export type EASEnvironmentAttributeData = {
  AttributeName: ProtocolString;
  Payload: "ConstantAttributeData";
  Attribute: "BoolAttributeData";
  Value: boolean;
  Operation: EASBoolAttributeOperationStringEnum;
} | {
  AttributeName: ProtocolString;
  Payload: "ConstantAttributeData";
  Attribute: "FloatAttributeData";
  Value: number;
  Operation: EASFloatAttributeOperationStringEnum;
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
} | {
  AttributeName: ProtocolString;
  Payload: "ConstantAttributeData";
  Attribute: "ColorAttributeData";
  Value: number[];
  Operation: EASColorAttributeOperationStringEnum;
} | {
  AttributeName: ProtocolString;
  Payload: "ConstantAttributeData";
  Attribute: "StringAttributeData";
  Value: ProtocolString;
  Operation: EASStringAttributeOperationStringEnum;
} | {
  AttributeName: ProtocolString;
  Payload: "TransitionAttributeData";
  FromAttribute: "BoolAttributeData";
  Value: boolean;
  Operation: EASBoolAttributeOperationStringEnum;
  ToAttribute: "BoolAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "TransitionAttributeData";
  FromAttribute: "BoolAttributeData";
  Value: boolean | number;
  Operation: EASBoolAttributeOperationStringEnum | EASFloatAttributeOperationStringEnum;
  ToAttribute: "FloatAttributeData";
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  Settings: EASTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "TransitionAttributeData";
  FromAttribute: "BoolAttributeData";
  Value: boolean | number[];
  Operation: EASBoolAttributeOperationStringEnum | EASColorAttributeOperationStringEnum;
  ToAttribute: "ColorAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "TransitionAttributeData";
  FromAttribute: "BoolAttributeData";
  Value: boolean | ProtocolString;
  Operation: EASBoolAttributeOperationStringEnum | EASStringAttributeOperationStringEnum;
  ToAttribute: "StringAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "TransitionAttributeData";
  FromAttribute: "FloatAttributeData";
  Value: number | boolean;
  Operation: EASFloatAttributeOperationStringEnum | EASBoolAttributeOperationStringEnum;
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  ToAttribute: "BoolAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "TransitionAttributeData";
  FromAttribute: "FloatAttributeData";
  Value: number;
  Operation: EASFloatAttributeOperationStringEnum;
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  ToAttribute: "FloatAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "TransitionAttributeData";
  FromAttribute: "FloatAttributeData";
  Value: number | number[];
  Operation: EASFloatAttributeOperationStringEnum | EASColorAttributeOperationStringEnum;
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  ToAttribute: "ColorAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "TransitionAttributeData";
  FromAttribute: "FloatAttributeData";
  Value: number | ProtocolString;
  Operation: EASFloatAttributeOperationStringEnum | EASStringAttributeOperationStringEnum;
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  ToAttribute: "StringAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "TransitionAttributeData";
  FromAttribute: "ColorAttributeData";
  Value: number[] | boolean;
  Operation: EASColorAttributeOperationStringEnum | EASBoolAttributeOperationStringEnum;
  ToAttribute: "BoolAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "TransitionAttributeData";
  FromAttribute: "ColorAttributeData";
  Value: number[] | number;
  Operation: EASColorAttributeOperationStringEnum | EASFloatAttributeOperationStringEnum;
  ToAttribute: "FloatAttributeData";
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  Settings: EASTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "TransitionAttributeData";
  FromAttribute: "ColorAttributeData";
  Value: number[];
  Operation: EASColorAttributeOperationStringEnum;
  ToAttribute: "ColorAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "TransitionAttributeData";
  FromAttribute: "ColorAttributeData";
  Value: number[] | ProtocolString;
  Operation: EASColorAttributeOperationStringEnum | EASStringAttributeOperationStringEnum;
  ToAttribute: "StringAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "TransitionAttributeData";
  FromAttribute: "StringAttributeData";
  Value: ProtocolString | boolean;
  Operation: EASStringAttributeOperationStringEnum | EASBoolAttributeOperationStringEnum;
  ToAttribute: "BoolAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "TransitionAttributeData";
  FromAttribute: "StringAttributeData";
  Value: ProtocolString | number;
  Operation: EASStringAttributeOperationStringEnum | EASFloatAttributeOperationStringEnum;
  ToAttribute: "FloatAttributeData";
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  Settings: EASTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "TransitionAttributeData";
  FromAttribute: "StringAttributeData";
  Value: ProtocolString | number[];
  Operation: EASStringAttributeOperationStringEnum | EASColorAttributeOperationStringEnum;
  ToAttribute: "ColorAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "TransitionAttributeData";
  FromAttribute: "StringAttributeData";
  Value: ProtocolString;
  Operation: EASStringAttributeOperationStringEnum;
  ToAttribute: "StringAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "NoiseTransitionAttributeData";
  FromAttribute: "BoolAttributeData";
  Value: boolean;
  Operation: EASBoolAttributeOperationStringEnum;
  ToAttribute: "BoolAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "NoiseTransitionAttributeData";
  FromAttribute: "BoolAttributeData";
  Value: boolean | number;
  Operation: EASBoolAttributeOperationStringEnum | EASFloatAttributeOperationStringEnum;
  ToAttribute: "FloatAttributeData";
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  Settings: EASNoiseTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "NoiseTransitionAttributeData";
  FromAttribute: "BoolAttributeData";
  Value: boolean | number[];
  Operation: EASBoolAttributeOperationStringEnum | EASColorAttributeOperationStringEnum;
  ToAttribute: "ColorAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "NoiseTransitionAttributeData";
  FromAttribute: "BoolAttributeData";
  Value: boolean | ProtocolString;
  Operation: EASBoolAttributeOperationStringEnum | EASStringAttributeOperationStringEnum;
  ToAttribute: "StringAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "NoiseTransitionAttributeData";
  FromAttribute: "FloatAttributeData";
  Value: number | boolean;
  Operation: EASFloatAttributeOperationStringEnum | EASBoolAttributeOperationStringEnum;
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  ToAttribute: "BoolAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "NoiseTransitionAttributeData";
  FromAttribute: "FloatAttributeData";
  Value: number;
  Operation: EASFloatAttributeOperationStringEnum;
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  ToAttribute: "FloatAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "NoiseTransitionAttributeData";
  FromAttribute: "FloatAttributeData";
  Value: number | number[];
  Operation: EASFloatAttributeOperationStringEnum | EASColorAttributeOperationStringEnum;
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  ToAttribute: "ColorAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "NoiseTransitionAttributeData";
  FromAttribute: "FloatAttributeData";
  Value: number | ProtocolString;
  Operation: EASFloatAttributeOperationStringEnum | EASStringAttributeOperationStringEnum;
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  ToAttribute: "StringAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "NoiseTransitionAttributeData";
  FromAttribute: "ColorAttributeData";
  Value: number[] | boolean;
  Operation: EASColorAttributeOperationStringEnum | EASBoolAttributeOperationStringEnum;
  ToAttribute: "BoolAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "NoiseTransitionAttributeData";
  FromAttribute: "ColorAttributeData";
  Value: number[] | number;
  Operation: EASColorAttributeOperationStringEnum | EASFloatAttributeOperationStringEnum;
  ToAttribute: "FloatAttributeData";
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  Settings: EASNoiseTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "NoiseTransitionAttributeData";
  FromAttribute: "ColorAttributeData";
  Value: number[];
  Operation: EASColorAttributeOperationStringEnum;
  ToAttribute: "ColorAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "NoiseTransitionAttributeData";
  FromAttribute: "ColorAttributeData";
  Value: number[] | ProtocolString;
  Operation: EASColorAttributeOperationStringEnum | EASStringAttributeOperationStringEnum;
  ToAttribute: "StringAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "NoiseTransitionAttributeData";
  FromAttribute: "StringAttributeData";
  Value: ProtocolString | boolean;
  Operation: EASStringAttributeOperationStringEnum | EASBoolAttributeOperationStringEnum;
  ToAttribute: "BoolAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "NoiseTransitionAttributeData";
  FromAttribute: "StringAttributeData";
  Value: ProtocolString | number;
  Operation: EASStringAttributeOperationStringEnum | EASFloatAttributeOperationStringEnum;
  ToAttribute: "FloatAttributeData";
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  Settings: EASNoiseTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "NoiseTransitionAttributeData";
  FromAttribute: "StringAttributeData";
  Value: ProtocolString | number[];
  Operation: EASStringAttributeOperationStringEnum | EASColorAttributeOperationStringEnum;
  ToAttribute: "ColorAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  AttributeName: ProtocolString;
  Payload: "NoiseTransitionAttributeData";
  FromAttribute: "StringAttributeData";
  Value: ProtocolString;
  Operation: EASStringAttributeOperationStringEnum;
  ToAttribute: "StringAttributeData";
  Settings: EASNoiseTransitionSettingsData;
};
export type EASFloatAttributeOperationStringEnum = "OVERRIDE" | "ALPHA_BLEND" | "ADD" | "SUBTRACT" | "MULTIPLY" | "MINIMUM" | "MAXIMUM";
export type EASFloatAttributeData = {
  Value: number;
  Operation: EASFloatAttributeOperationStringEnum;
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
};
export type EASNoiseAlignmentTypeEnum = "MinLocalTransitionEnd";
export type EASNoiseAlignment = {
  Type: EASNoiseAlignmentTypeEnum;
  Value: number;
};
export type EASNoiseTransitionAttributeData = {
  FromAttribute: "BoolAttributeData";
  Value: boolean;
  Operation: EASBoolAttributeOperationStringEnum;
  ToAttribute: "BoolAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  FromAttribute: "BoolAttributeData";
  Value: boolean | number;
  Operation: EASBoolAttributeOperationStringEnum | EASFloatAttributeOperationStringEnum;
  ToAttribute: "FloatAttributeData";
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  Settings: EASNoiseTransitionSettingsData;
} | {
  FromAttribute: "BoolAttributeData";
  Value: boolean | number[];
  Operation: EASBoolAttributeOperationStringEnum | EASColorAttributeOperationStringEnum;
  ToAttribute: "ColorAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  FromAttribute: "BoolAttributeData";
  Value: boolean | ProtocolString;
  Operation: EASBoolAttributeOperationStringEnum | EASStringAttributeOperationStringEnum;
  ToAttribute: "StringAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  FromAttribute: "FloatAttributeData";
  Value: number | boolean;
  Operation: EASFloatAttributeOperationStringEnum | EASBoolAttributeOperationStringEnum;
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  ToAttribute: "BoolAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  FromAttribute: "FloatAttributeData";
  Value: number;
  Operation: EASFloatAttributeOperationStringEnum;
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  ToAttribute: "FloatAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  FromAttribute: "FloatAttributeData";
  Value: number | number[];
  Operation: EASFloatAttributeOperationStringEnum | EASColorAttributeOperationStringEnum;
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  ToAttribute: "ColorAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  FromAttribute: "FloatAttributeData";
  Value: number | ProtocolString;
  Operation: EASFloatAttributeOperationStringEnum | EASStringAttributeOperationStringEnum;
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  ToAttribute: "StringAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  FromAttribute: "ColorAttributeData";
  Value: number[] | boolean;
  Operation: EASColorAttributeOperationStringEnum | EASBoolAttributeOperationStringEnum;
  ToAttribute: "BoolAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  FromAttribute: "ColorAttributeData";
  Value: number[] | number;
  Operation: EASColorAttributeOperationStringEnum | EASFloatAttributeOperationStringEnum;
  ToAttribute: "FloatAttributeData";
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  Settings: EASNoiseTransitionSettingsData;
} | {
  FromAttribute: "ColorAttributeData";
  Value: number[];
  Operation: EASColorAttributeOperationStringEnum;
  ToAttribute: "ColorAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  FromAttribute: "ColorAttributeData";
  Value: number[] | ProtocolString;
  Operation: EASColorAttributeOperationStringEnum | EASStringAttributeOperationStringEnum;
  ToAttribute: "StringAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  FromAttribute: "StringAttributeData";
  Value: ProtocolString | boolean;
  Operation: EASStringAttributeOperationStringEnum | EASBoolAttributeOperationStringEnum;
  ToAttribute: "BoolAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  FromAttribute: "StringAttributeData";
  Value: ProtocolString | number;
  Operation: EASStringAttributeOperationStringEnum | EASFloatAttributeOperationStringEnum;
  ToAttribute: "FloatAttributeData";
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  Settings: EASNoiseTransitionSettingsData;
} | {
  FromAttribute: "StringAttributeData";
  Value: ProtocolString | number[];
  Operation: EASStringAttributeOperationStringEnum | EASColorAttributeOperationStringEnum;
  ToAttribute: "ColorAttributeData";
  Settings: EASNoiseTransitionSettingsData;
} | {
  FromAttribute: "StringAttributeData";
  Value: ProtocolString;
  Operation: EASStringAttributeOperationStringEnum;
  ToAttribute: "StringAttributeData";
  Settings: EASNoiseTransitionSettingsData;
};
export type EasingTypeEnum = "linear" | "spring" | "in_quad" | "out_quad" | "in_out_quad" | "in_cubic" | "out_cubic" | "in_out_cubic" | "in_quart" | "out_quart" | "in_out_quart" | "in_quint" | "out_quint" | "in_out_quint" | "in_sine" | "out_sine" | "in_out_sine" | "in_expo" | "out_expo" | "in_out_expo" | "in_circ" | "out_circ" | "in_out_circ" | "in_bounce" | "out_bounce" | "in_out_bounce" | "in_back" | "out_back" | "in_out_back" | "in_elastic" | "out_elastic" | "in_out_elastic";
export type EASNoiseTransitionSettingsData = {
  TotalTransitionTicks: number;
  CurrentTransitionTicks: number;
  Easing: EasingTypeEnum;
  ClockName: ProtocolString;
  LocalTransitionTicks: number;
  NoiseName: ProtocolString;
  NoiseAlignment: EASNoiseAlignment;
};
export type EASStringAttributeOperationStringEnum = "OVERRIDE";
export type EASStringAttributeData = {
  Value: ProtocolString;
  Operation: EASStringAttributeOperationStringEnum;
};
export type EASTransitionAttributeData = {
  FromAttribute: "BoolAttributeData";
  Value: boolean;
  Operation: EASBoolAttributeOperationStringEnum;
  ToAttribute: "BoolAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  FromAttribute: "BoolAttributeData";
  Value: boolean | number;
  Operation: EASBoolAttributeOperationStringEnum | EASFloatAttributeOperationStringEnum;
  ToAttribute: "FloatAttributeData";
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  Settings: EASTransitionSettingsData;
} | {
  FromAttribute: "BoolAttributeData";
  Value: boolean | number[];
  Operation: EASBoolAttributeOperationStringEnum | EASColorAttributeOperationStringEnum;
  ToAttribute: "ColorAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  FromAttribute: "BoolAttributeData";
  Value: boolean | ProtocolString;
  Operation: EASBoolAttributeOperationStringEnum | EASStringAttributeOperationStringEnum;
  ToAttribute: "StringAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  FromAttribute: "FloatAttributeData";
  Value: number | boolean;
  Operation: EASFloatAttributeOperationStringEnum | EASBoolAttributeOperationStringEnum;
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  ToAttribute: "BoolAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  FromAttribute: "FloatAttributeData";
  Value: number;
  Operation: EASFloatAttributeOperationStringEnum;
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  ToAttribute: "FloatAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  FromAttribute: "FloatAttributeData";
  Value: number | number[];
  Operation: EASFloatAttributeOperationStringEnum | EASColorAttributeOperationStringEnum;
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  ToAttribute: "ColorAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  FromAttribute: "FloatAttributeData";
  Value: number | ProtocolString;
  Operation: EASFloatAttributeOperationStringEnum | EASStringAttributeOperationStringEnum;
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  ToAttribute: "StringAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  FromAttribute: "ColorAttributeData";
  Value: number[] | boolean;
  Operation: EASColorAttributeOperationStringEnum | EASBoolAttributeOperationStringEnum;
  ToAttribute: "BoolAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  FromAttribute: "ColorAttributeData";
  Value: number[] | number;
  Operation: EASColorAttributeOperationStringEnum | EASFloatAttributeOperationStringEnum;
  ToAttribute: "FloatAttributeData";
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  Settings: EASTransitionSettingsData;
} | {
  FromAttribute: "ColorAttributeData";
  Value: number[];
  Operation: EASColorAttributeOperationStringEnum;
  ToAttribute: "ColorAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  FromAttribute: "ColorAttributeData";
  Value: number[] | ProtocolString;
  Operation: EASColorAttributeOperationStringEnum | EASStringAttributeOperationStringEnum;
  ToAttribute: "StringAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  FromAttribute: "StringAttributeData";
  Value: ProtocolString | boolean;
  Operation: EASStringAttributeOperationStringEnum | EASBoolAttributeOperationStringEnum;
  ToAttribute: "BoolAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  FromAttribute: "StringAttributeData";
  Value: ProtocolString | number;
  Operation: EASStringAttributeOperationStringEnum | EASFloatAttributeOperationStringEnum;
  ToAttribute: "FloatAttributeData";
  ConstraintMin: number | undefined;
  ConstraintMax: number | undefined;
  Settings: EASTransitionSettingsData;
} | {
  FromAttribute: "StringAttributeData";
  Value: ProtocolString | number[];
  Operation: EASStringAttributeOperationStringEnum | EASColorAttributeOperationStringEnum;
  ToAttribute: "ColorAttributeData";
  Settings: EASTransitionSettingsData;
} | {
  FromAttribute: "StringAttributeData";
  Value: ProtocolString;
  Operation: EASStringAttributeOperationStringEnum;
  ToAttribute: "StringAttributeData";
  Settings: EASTransitionSettingsData;
};
export type EASTransitionSettingsData = {
  TotalTransitionTicks: number;
  CurrentTransitionTicks: number;
  Easing: EasingTypeEnum;
  ClockName: ProtocolString;
};
export type ECSProfilingDiagnosticsEntityDiagnosticTimingInfo = {
  DisplayName: ProtocolString;
  Entity: ProtocolString;
  TimeInNS: bigint;
  PercentOfTotal: number;
  Position: Vec3 | undefined;
  Dimension: ProtocolString | undefined;
};
export type ECSProfilingDiagnosticsSystemCategory = {
  CategoryName: ProtocolString;
  SystemIndex: bigint;
};
export type ECSProfilingDiagnosticsSystemDiagnosticTimingInfo = {
  DisplayName: ProtocolString;
  SystemIndex: bigint;
  TimeInNS: bigint;
  PercentOfTotal: number;
};
export type EducationLevelSettings = {
  CodeBuilderDefaultURI: ProtocolString;
  CodeBuilderTitle: ProtocolString;
  CanResizeCodeBuilder: boolean;
  DisableLegacyTitleBar: boolean;
  PostProcessFilter: ProtocolString;
  ScreenshotBorderResourcePath: ProtocolString;
  AgentCapabilities: AgentCapabilities | undefined;
  LocalSettings: EducationLocalLevelSettings;
  DeprecatedAlwaysFalse: boolean;
  ExternalLinkSettings: ExternalLinkSettings | undefined;
};
export type EducationLocalLevelSettings = {
  CodeBuilderOverrideUri: ProtocolString | undefined;
};
export type EduSharedUriResource = {
  ButtonName: ProtocolString;
  LinkUri: ProtocolString;
};
export type EllipsoidDataPayload = {
  Radii: Vec3;
  SegmentsPerAxis: number;
};
export type EnchantmentTypeEnum = "Protection" | "FireProtection" | "FeatherFalling" | "BlastProtection" | "ProjectileProtection" | "Thorns" | "Respiration" | "DepthStrider" | "AquaAffinity" | "Sharpness" | "Smite" | "BaneOfArthropods" | "Knockback" | "FireAspect" | "Looting" | "Efficiency" | "SilkTouch" | "Unbreaking" | "Fortune" | "Power" | "Punch" | "Flame" | "Infinity" | "LuckOfTheSea" | "Lure" | "FrostWalker" | "Mending" | "CurseOfBinding" | "CurseOfVanishing" | "Impaling" | "Riptide" | "Loyalty" | "Channeling" | "Multishot" | "Piercing" | "QuickCharge" | "SoulSpeed" | "SwiftSneak" | "WindBurst" | "Density" | "Breach" | "Lunge" | "NumEnchantments" | "InvalidEnchantment";
export type EnchantmentInstance = {
  EnchantType: EnchantmentTypeEnum;
  EnchantLevel: number;
};
export type EndTag = {};
export type Experiments = {
  Toggles: CerealizerExperimentsAnonExperimentToggle[];
  ExperimentsEverToggled: boolean;
};
export type ExternalLinkSettings = {
  URL: ProtocolString;
  DisplayName: ProtocolString;
};
export type FeatureRegistryFeatureBinaryJsonFormat = {
  FeatureName: ProtocolString;
  BinaryJsonOutput: ProtocolString;
};
export type FloatTag = {
  Data: number;
};
export type ContainerEnumNameEnum = "AnvilInputContainer" | "AnvilMaterialContainer" | "AnvilResultPreviewContainer" | "SmithingTableInputContainer" | "SmithingTableMaterialContainer" | "SmithingTableResultPreviewContainer" | "ArmorContainer" | "LevelEntityContainer" | "BeaconPaymentContainer" | "BrewingStandInputContainer" | "BrewingStandResultContainer" | "BrewingStandFuelContainer" | "CombinedHotbarAndInventoryContainer" | "CraftingInputContainer" | "CraftingOutputPreviewContainer" | "RecipeConstructionContainer" | "RecipeNatureContainer" | "RecipeItemsContainer" | "RecipeSearchContainer" | "RecipeSearchBarContainer" | "RecipeEquipmentContainer" | "RecipeBookContainer" | "EnchantingInputContainer" | "EnchantingMaterialContainer" | "FurnaceFuelContainer" | "FurnaceIngredientContainer" | "FurnaceResultContainer" | "HorseEquipContainer" | "HotbarContainer" | "InventoryContainer" | "ShulkerBoxContainer" | "TradeIngredient1Container" | "TradeIngredient2Container" | "TradeResultPreviewContainer" | "OffhandContainer" | "CompoundCreatorInput" | "CompoundCreatorOutputPreview" | "ElementConstructorOutputPreview" | "MaterialReducerInput" | "MaterialReducerOutput" | "LabTableInput" | "LoomInputContainer" | "LoomDyeContainer" | "LoomMaterialContainer" | "LoomResultPreviewContainer" | "BlastFurnaceIngredientContainer" | "SmokerIngredientContainer" | "Trade2Ingredient1Container" | "Trade2Ingredient2Container" | "Trade2ResultPreviewContainer" | "GrindstoneInputContainer" | "GrindstoneAdditionalContainer" | "GrindstoneResultPreviewContainer" | "StonecutterInputContainer" | "StonecutterResultPreviewContainer" | "CartographyInputContainer" | "CartographyAdditionalContainer" | "CartographyResultPreviewContainer" | "BarrelContainer" | "CursorContainer" | "CreatedOutputContainer" | "SmithingTableTemplateContainer" | "CrafterLevelEntityContainer" | "DynamicContainer" | "RecipeFoodContainer" | "RecipeBlocksContainer" | "RecipeFurnaceItemsContainer" | "DiscPressBlockContainer" | "DiscPressDyeContainer" | "DiscPressDiscContainer" | "DiscPressResultPreviewContainer" | "VirtualContainer";
export type FullContainerName = {
  ContainerName: ContainerEnumNameEnum;
  DynamicID: number | undefined;
};
export type FurnaceLeftTabIndexEnum = "None" | "RecipeFood" | "RecipeItems" | "RecipeBlocks" | "RecipeSearch" | "Inventory";
export type FurnaceLayoutEnum = "None" | "InventoryOnly" | "Default";
export type FurnaceOptions = {
  LeftFurnaceTab: FurnaceLeftTabIndexEnum;
  Filtering: boolean;
  Layout: FurnaceLayoutEnum;
};
export type GameRule = {
  RuleName: ProtocolString;
  RuleCanBeModified: boolean;
  RuleValue: "None";
} | {
  RuleName: ProtocolString;
  RuleCanBeModified: boolean;
  RuleValue: "Bool";
  _anon: boolean;
} | {
  RuleName: ProtocolString;
  RuleCanBeModified: boolean;
  RuleValue: "Int32";
  _anon: number;
} | {
  RuleName: ProtocolString;
  RuleCanBeModified: boolean;
  RuleValue: "Float";
  _anon: number;
};
export type GameRulesChangedPacketData = {
  RulesList: GameRule[];
};
export type Int64Tag = {
  Data: bigint;
};
export type IntTag = {
  Data: number;
};
export type InventoryAction = {
  Source: InventorySource;
  Slot: number;
  FromItem: CerealizerNetworkItemStackDescriptorSerializedData;
  ToItem: CerealizerNetworkItemStackDescriptorSerializedData;
};
export type InventoryMismatchData = {
  Actions: InventoryTransactionData;
};
export type InventoryLeftTabIndexEnum = "None" | "RecipeConstruction" | "RecipeEquipment" | "RecipeItems" | "RecipeNature" | "RecipeSearch" | "Survival";
export type InventoryRightTabIndexEnum = "None" | "FullScreen" | "Crafting" | "Armor";
export type InventoryLayoutEnum = "None" | "InventoryOnly" | "Default" | "RecipeBookOnly";
export type InventoryOptions = {
  LeftInventoryTab: InventoryLeftTabIndexEnum;
  RightInventoryTab: InventoryRightTabIndexEnum;
  Filtering: boolean;
  LayoutInv: InventoryLayoutEnum;
  LayoutCraft: InventoryLayoutEnum;
};
export type InventorySourceTypeEnum = "Container Inventory" | "Global Inventory" | "World Interaction" | "Creative Inventory" | "Non Implemented Feature TODO";
export type InventorySourceInventorySourceFlagsEnum = "No Flag" | "World Interaction Random";
export type InventorySource = {
  SourceType: InventorySourceTypeEnum;
  ContainerID: number | undefined;
  BitFlags: InventorySourceInventorySourceFlagsEnum | undefined;
};
export type InventoryTransactionData = {
  Actions: InventoryAction[];
};
export type ItemVersionEnum = "Legacy" | "DataDriven" | "None";
export type ItemData = {
  ItemName: ProtocolString;
  ItemId: number;
  IsComponentBased: boolean;
  ItemVersion: ItemVersionEnum;
  ItemComponentData: NBT;
};
export type ItemEnchantOption = {
  Cost: number;
  Enchants: ItemEnchants;
  EnchantName: ProtocolString;
  EnchantNetId: TypedServerNetIdStructRecipeNetIdTag;
};
export type ItemEnchants = {
  Slot: number;
  ItemEnchants: EnchantmentInstance[][];
};
export type ItemReleaseInventoryTransactionActionTypeEnum = "Release" | "Use";
export type HandSlotEnum = "Mainhand" | "Offhand";
export type ItemReleaseInventoryTransaction = {
  Actions: InventoryTransactionData;
  ActionType: ItemReleaseInventoryTransactionActionTypeEnum;
  Slot: number;
  Item: CerealizerNetworkItemStackDescriptorSerializedData;
  FromPosition: Vec3;
  Hand: HandSlotEnum;
};
export type ItemStackRequestActionTypeEnum = "Take" | "Place" | "Swap" | "Drop" | "Destroy" | "Consume" | "Create" | "PlaceInItemContainer" | "TakeFromItemContainer" | "ScreenLabTableCombine" | "ScreenBeaconPayment" | "ScreenHUDMineBlock" | "CraftRecipe" | "CraftRecipeAuto" | "CraftCreative" | "CraftRecipeOptional" | "CraftRepairAndDisenchant" | "CraftLoom" | "CraftDiscPress" | "CraftNonImplemented" | "CraftResults";
export type ItemStackRequestCerealBeaconPaymentActionData = {
  ActionType: ItemStackRequestActionTypeEnum;
  PrimaryEffectId: number;
  SecondaryEffectId: number;
};
export type ItemStackRequestCerealConsumeActionData = {
  ActionType: ItemStackRequestActionTypeEnum;
  Amount: number;
  Source: ItemStackRequestCerealSlotInfoData;
};
export type ItemStackRequestCerealCraftCreativeActionData = {
  ActionType: ItemStackRequestActionTypeEnum;
  CreativeItemNetId: number;
  NumberOfRequestedCrafts: number;
};
export type ItemStackRequestCerealCraftDiscPressActionData = {
  ActionType: ItemStackRequestActionTypeEnum;
  TrackSoundEventId: ProtocolString;
  NumCrafts: number;
};
export type ItemStackRequestCerealCraftLoomActionData = {
  ActionType: ItemStackRequestActionTypeEnum;
  PatternNameId: ProtocolString;
  NumCrafts: number;
};
export type ItemStackRequestCerealCraftNonImplementedActionData = {
  ActionType: ItemStackRequestActionTypeEnum;
};
export type ItemStackRequestCerealCraftRecipeActionData = {
  ActionType: ItemStackRequestActionTypeEnum;
  RecipeNetId: TypedServerNetIdStructRecipeNetIdTag;
  NumberOfRequestedCrafts: number;
};
export type ItemStackRequestCerealCraftRecipeAutoActionData = {
  ActionType: ItemStackRequestActionTypeEnum;
  RecipeNetId: TypedServerNetIdStructRecipeNetIdTag;
  NumberOfRequestedCrafts: number;
  Ingredients: ItemStackRequestCerealRecipeIngredientData[];
};
export type ItemStackRequestCerealCraftRecipeOptionalActionData = {
  ActionType: ItemStackRequestActionTypeEnum;
  RecipeNetId: TypedServerNetIdStructRecipeNetIdTag;
  FilteredStringIndex: number;
};
export type ItemStackRequestCerealCraftRepairAndDisenchantActionData = {
  ActionType: ItemStackRequestActionTypeEnum;
  RecipeNetId: number;
  NumberOfRequestedCrafts: number;
  RepairCost: number;
};
export type ItemStackRequestCerealCraftResultsActionData = {
  ActionType: ItemStackRequestActionTypeEnum;
  CraftResults: ItemStackRequestCerealNetworkItemInstanceDescriptorData[];
  NumCrafts: number;
};
export type ItemStackRequestCerealCreateActionData = {
  ActionType: ItemStackRequestActionTypeEnum;
  ResultsIndex: number;
};
export type ItemStackRequestCerealDestroyActionData = {
  ActionType: ItemStackRequestActionTypeEnum;
  Amount: number;
  Source: ItemStackRequestCerealSlotInfoData;
};
export type ItemStackRequestCerealDropActionData = {
  ActionType: ItemStackRequestActionTypeEnum;
  Amount: number;
  Source: ItemStackRequestCerealSlotInfoData;
  Randomly: boolean;
};
export type ItemStackRequestCerealItemDescriptorTypeEnum = "Empty" | "ItemName" | "Molang" | "ItemTag";
export type ItemStackRequestCerealEmptyItemDescriptorData = {
  DescriptorType: ItemStackRequestCerealItemDescriptorTypeEnum;
};
export type ItemStackRequestCerealItemNameDescriptorData = {
  DescriptorType: ItemStackRequestCerealItemDescriptorTypeEnum;
  FullName: ProtocolString;
  AuxValue: number;
};
export type ItemStackRequestCerealItemTagDescriptorData = {
  DescriptorType: ItemStackRequestCerealItemDescriptorTypeEnum;
  ItemTag: ProtocolString;
};
export type ItemStackRequestCerealLabTableCombineActionData = {
  ActionType: ItemStackRequestActionTypeEnum;
};
export type ItemStackRequestCerealMineBlockActionData = {
  ActionType: ItemStackRequestActionTypeEnum;
  Slot: number;
  PredictedDurability: number;
  NetIdVariant: number;
};
export type MolangVersionEnum = "BeforeVersioning" | "Initial" | "FixedItemRemainingUseDurationQuery" | "ExpressionErrorMessages" | "UnexpectedOperatorErrors" | "ConditionalOperatorAssociativity" | "ComparisonAndLogicalOperatorPrecedence" | "DivideByNegativeValue" | "FixedCapeFlapAmountQuery" | "QueryBlockPropertyRenamedToState" | "DeprecateOldBlockQueryNames" | "DeprecatedSnifferAndCamelQueries" | "LeafSupportingInFirstSolidBlockBelow" | "HardcodedMolang" | "NumValidVersions" | "Invalid";
export type ItemStackRequestCerealMolangItemDescriptorData = {
  DescriptorType: ItemStackRequestCerealItemDescriptorTypeEnum;
  TagExpression: ProtocolString;
  MolangVersion: MolangVersionEnum;
};
export type ItemStackRequestCerealNetworkItemInstanceDescriptorData = {
  ItemDescriptor: "EmptyItemDescriptorData";
  DescriptorType: ItemStackRequestCerealItemDescriptorTypeEnum;
  StackSize: number;
  BlockRuntimeId: number;
  UserDataBuffer: ProtocolString;
} | {
  ItemDescriptor: "ItemNameDescriptorData";
  DescriptorType: ItemStackRequestCerealItemDescriptorTypeEnum;
  FullName: ProtocolString;
  AuxValue: number;
  StackSize: number;
  BlockRuntimeId: number;
  UserDataBuffer: ProtocolString;
} | {
  ItemDescriptor: "MolangItemDescriptorData";
  DescriptorType: ItemStackRequestCerealItemDescriptorTypeEnum;
  TagExpression: ProtocolString;
  MolangVersion: MolangVersionEnum;
  StackSize: number;
  BlockRuntimeId: number;
  UserDataBuffer: ProtocolString;
} | {
  ItemDescriptor: "ItemTagDescriptorData";
  DescriptorType: ItemStackRequestCerealItemDescriptorTypeEnum;
  ItemTag: ProtocolString;
  StackSize: number;
  BlockRuntimeId: number;
  UserDataBuffer: ProtocolString;
};
export type ItemStackRequestCerealPlaceActionData = {
  ActionType: ItemStackRequestActionTypeEnum;
  Amount: number;
  Source: ItemStackRequestCerealSlotInfoData;
  Destination: ItemStackRequestCerealSlotInfoData;
};
export type ItemStackRequestCerealRecipeIngredientData = {
  ItemDescriptor: "EmptyItemDescriptorData";
  DescriptorType: ItemStackRequestCerealItemDescriptorTypeEnum;
  StackSize: number;
} | {
  ItemDescriptor: "ItemNameDescriptorData";
  DescriptorType: ItemStackRequestCerealItemDescriptorTypeEnum;
  FullName: ProtocolString;
  AuxValue: number;
  StackSize: number;
} | {
  ItemDescriptor: "MolangItemDescriptorData";
  DescriptorType: ItemStackRequestCerealItemDescriptorTypeEnum;
  TagExpression: ProtocolString;
  MolangVersion: MolangVersionEnum;
  StackSize: number;
} | {
  ItemDescriptor: "ItemTagDescriptorData";
  DescriptorType: ItemStackRequestCerealItemDescriptorTypeEnum;
  ItemTag: ProtocolString;
  StackSize: number;
};
export type TextProcessingEventOriginEnum = "ServerChatPublic" | "ServerChatWhisper" | "SignText" | "AnvilText" | "BookAndQuillText" | "CommandBlockText" | "BlockActorDataText" | "JoinEventText" | "LeaveEventText" | "SlashCommandChat" | "CartographyText" | "KickCommand" | "TitleCommand" | "SummonCommand" | "ServerForm" | "DataDrivenUI" | "unknown";
export type ItemStackRequestCerealRequestData = {
  ClientRequestId: TypedClientNetIdStructItemStackRequestIdTagInt32T0;
  Actions: ({
  ActionsType: "TakeActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  Amount: number;
  Source: ItemStackRequestCerealSlotInfoData;
  Destination: ItemStackRequestCerealSlotInfoData;
} | {
  ActionsType: "PlaceActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  Amount: number;
  Source: ItemStackRequestCerealSlotInfoData;
  Destination: ItemStackRequestCerealSlotInfoData;
} | {
  ActionsType: "SwapActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  Source: ItemStackRequestCerealSlotInfoData;
  Destination: ItemStackRequestCerealSlotInfoData;
} | {
  ActionsType: "DropActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  Amount: number;
  Source: ItemStackRequestCerealSlotInfoData;
  Randomly: boolean;
} | {
  ActionsType: "DestroyActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  Amount: number;
  Source: ItemStackRequestCerealSlotInfoData;
} | {
  ActionsType: "ConsumeActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  Amount: number;
  Source: ItemStackRequestCerealSlotInfoData;
} | {
  ActionsType: "CreateActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  ResultsIndex: number;
} | {
  ActionsType: "LabTableCombineActionData";
  ActionType: ItemStackRequestActionTypeEnum;
} | {
  ActionsType: "BeaconPaymentActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  PrimaryEffectId: number;
  SecondaryEffectId: number;
} | {
  ActionsType: "MineBlockActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  Slot: number;
  PredictedDurability: number;
  NetIdVariant: number;
} | {
  ActionsType: "CraftRecipeActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  RecipeNetId: TypedServerNetIdStructRecipeNetIdTag;
  NumberOfRequestedCrafts: number;
} | {
  ActionsType: "CraftRecipeAutoActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  RecipeNetId: TypedServerNetIdStructRecipeNetIdTag;
  NumberOfRequestedCrafts: number;
  Ingredients: ItemStackRequestCerealRecipeIngredientData[];
} | {
  ActionsType: "CraftCreativeActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  CreativeItemNetId: number;
  NumberOfRequestedCrafts: number;
} | {
  ActionsType: "CraftRecipeOptionalActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  RecipeNetId: TypedServerNetIdStructRecipeNetIdTag;
  FilteredStringIndex: number;
} | {
  ActionsType: "CraftRepairAndDisenchantActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  RecipeNetId: number;
  NumberOfRequestedCrafts: number;
  RepairCost: number;
} | {
  ActionsType: "CraftLoomActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  PatternNameId: ProtocolString;
  NumCrafts: number;
} | {
  ActionsType: "CraftDiscPressActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  TrackSoundEventId: ProtocolString;
  NumCrafts: number;
} | {
  ActionsType: "CraftNonImplementedActionData";
  ActionType: ItemStackRequestActionTypeEnum;
} | {
  ActionsType: "CraftResultsActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  CraftResults: ItemStackRequestCerealNetworkItemInstanceDescriptorData[];
  NumCrafts: number;
})[];
  StringsToFilter: ProtocolString[];
  StringsToFilterOrigin: TextProcessingEventOriginEnum;
};
export type ItemStackRequestCerealSlotInfoData = {
  FullContainerName: FullContainerName;
  Slot: number;
  NetIdVariant: number;
};
export type ItemStackRequestCerealSwapActionData = {
  ActionType: ItemStackRequestActionTypeEnum;
  Source: ItemStackRequestCerealSlotInfoData;
  Destination: ItemStackRequestCerealSlotInfoData;
};
export type ItemStackRequestCerealTakeActionData = {
  ActionType: ItemStackRequestActionTypeEnum;
  Amount: number;
  Source: ItemStackRequestCerealSlotInfoData;
  Destination: ItemStackRequestCerealSlotInfoData;
};
export type ItemStackRequestPacketDataRequestData = {
  ClientRequestId: TypedClientNetIdStructItemStackRequestIdTagInt32T0;
  Actions: ({
  ActionsType: "TakeActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  Amount: number;
  Source: ItemStackRequestCerealSlotInfoData;
  Destination: ItemStackRequestCerealSlotInfoData;
} | {
  ActionsType: "PlaceActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  Amount: number;
  Source: ItemStackRequestCerealSlotInfoData;
  Destination: ItemStackRequestCerealSlotInfoData;
} | {
  ActionsType: "SwapActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  Source: ItemStackRequestCerealSlotInfoData;
  Destination: ItemStackRequestCerealSlotInfoData;
} | {
  ActionsType: "DropActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  Amount: number;
  Source: ItemStackRequestCerealSlotInfoData;
  Randomly: boolean;
} | {
  ActionsType: "DestroyActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  Amount: number;
  Source: ItemStackRequestCerealSlotInfoData;
} | {
  ActionsType: "ConsumeActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  Amount: number;
  Source: ItemStackRequestCerealSlotInfoData;
} | {
  ActionsType: "CreateActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  ResultsIndex: number;
} | {
  ActionsType: "LabTableCombineActionData";
  ActionType: ItemStackRequestActionTypeEnum;
} | {
  ActionsType: "BeaconPaymentActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  PrimaryEffectId: number;
  SecondaryEffectId: number;
} | {
  ActionsType: "MineBlockActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  Slot: number;
  PredictedDurability: number;
  NetIdVariant: number;
} | {
  ActionsType: "CraftRecipeActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  RecipeNetId: TypedServerNetIdStructRecipeNetIdTag;
  NumberOfRequestedCrafts: number;
} | {
  ActionsType: "CraftRecipeAutoActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  RecipeNetId: TypedServerNetIdStructRecipeNetIdTag;
  NumberOfRequestedCrafts: number;
  Ingredients: ItemStackRequestCerealRecipeIngredientData[];
} | {
  ActionsType: "CraftCreativeActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  CreativeItemNetId: number;
  NumberOfRequestedCrafts: number;
} | {
  ActionsType: "CraftRecipeOptionalActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  RecipeNetId: TypedServerNetIdStructRecipeNetIdTag;
  FilteredStringIndex: number;
} | {
  ActionsType: "CraftRepairAndDisenchantActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  RecipeNetId: number;
  NumberOfRequestedCrafts: number;
  RepairCost: number;
} | {
  ActionsType: "CraftLoomActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  PatternNameId: ProtocolString;
  NumCrafts: number;
} | {
  ActionsType: "CraftDiscPressActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  TrackSoundEventId: ProtocolString;
  NumCrafts: number;
} | {
  ActionsType: "CraftNonImplementedActionData";
  ActionType: ItemStackRequestActionTypeEnum;
} | {
  ActionsType: "CraftResultsActionData";
  ActionType: ItemStackRequestActionTypeEnum;
  CraftResults: ItemStackRequestCerealNetworkItemInstanceDescriptorData[];
  NumCrafts: number;
})[];
  StringsToFilter: ProtocolString[];
  StringsToFilterOrigin: TextProcessingEventOriginEnum;
};
export type ItemStackResponseContainerInfo = {
  FullContainerName: FullContainerName;
  Slots: ItemStackResponseSlotInfo[];
};
export type ItemStackNetResultEnum = "Success" | "Error" | "InvalidRequestActionType" | "ActionRequestNotAllowed" | "ScreenHandlerEndRequestFailed" | "ItemRequestActionHandlerCommitFailed" | "InvalidRequestCraftActionType" | "InvalidCraftRequest" | "InvalidCraftRequestScreen" | "InvalidCraftResult" | "InvalidCraftResultIndex" | "InvalidCraftResultItem" | "InvalidItemNetId" | "MissingCreatedOutputContainer" | "FailedToSetCreatedItemOutputSlot" | "RequestAlreadyInProgress" | "FailedToInitSparseContainer" | "ResultTransferFailed" | "ExpectedItemSlotNotFullyConsumed" | "ExpectedAnywhereItemNotFullyConsumed" | "ItemAlreadyConsumedFromSlot" | "ConsumedTooMuchFromSlot" | "MismatchSlotExpectedConsumedItem" | "MismatchSlotExpectedConsumedItemNetIdVariant" | "FailedToMatchExpectedSlotConsumedItem" | "FailedToMatchExpectedAllowedAnywhereConsumedItem" | "ConsumedItemOutOfAllowedSlotRange" | "ConsumedItemNotAllowed" | "PlayerNotInCreativeMode" | "InvalidExperimentalRecipeRequest" | "FailedToCraftCreative" | "FailedToGetLevelRecipe" | "FailedToFindRecipeByNetId" | "MismatchedCraftingSize" | "MissingInputSparseContainer" | "MismatchedRecipeForInputGridItems" | "EmptyCraftResults" | "FailedToEnchant" | "MissingInputItem" | "InsufficientPlayerLevelToEnchant" | "MissingMaterialItem" | "MissingActor" | "UnknownPrimaryEffect" | "PrimaryEffectOutOfRange" | "PrimaryEffectUnavailable" | "SecondaryEffectOutOfRange" | "SecondaryEffectUnavailable" | "DstContainerEqualToCreatedOutputContainer" | "DstContainerAndSlotEqualToSrcContainerAndSlot" | "FailedToValidateSrcSlot" | "FailedToValidateDstSlot" | "InvalidAdjustedAmount" | "InvalidItemSetType" | "InvalidTransferAmount" | "CannotSwapItem" | "CannotPlaceItem" | "UnhandledItemSetType" | "InvalidRemovedAmount" | "InvalidRegion" | "CannotDropItem" | "CannotDestroyItem" | "InvalidSourceContainer" | "ItemNotConsumed" | "InvalidNumCrafts" | "InvalidCraftResultStackSize" | "CannotRemoveItem" | "CannotConsumeItem" | "ScreenStackError";
export type ItemStackResponseInfo = {
  Result: ItemStackNetResultEnum;
  ClientRequestId: TypedClientNetIdStructItemStackRequestIdTagInt32T0;
  Containers: ItemStackResponseContainerInfo[] | undefined;
};
export type ItemStackResponseSlotInfo = {
  RequestedSlot: number;
  Slot: number;
  Amount: number;
  ItemStackNetId: TypedServerNetIdStructItemStackNetIdTagInt32T0 | undefined;
  CustomName: BedrockSafetyRedactableString;
  DurabilityCorrection: number;
};
export type ItemUseInventoryTransactionActionTypeEnum = "Place" | "Use" | "Destroy" | "Use As Attack";
export type ItemUseInventoryTransactionTriggerTypeEnum = "Unknown" | "Player Input" | "Simulation Tick";
export type ItemUseInventoryTransactionPredictedResultEnum = "Failure" | "Success";
export type ItemUseInventoryTransactionClientCooldownStateEnum = "Off" | "On";
export type ItemUseInventoryTransaction = {
  Actions: InventoryTransactionData;
  ActionType: ItemUseInventoryTransactionActionTypeEnum;
  TriggerType: ItemUseInventoryTransactionTriggerTypeEnum;
  Position: BlockPos;
  Face: number;
  Slot: number;
  Hand: HandSlotEnum;
  Item: CerealizerNetworkItemStackDescriptorSerializedData;
  FromPosition: Vec3;
  ClickPosition: Vec3;
  TargetBlockId: number;
  ClientInteractPrediction: ItemUseInventoryTransactionPredictedResultEnum;
  ClientCooldownState: ItemUseInventoryTransactionClientCooldownStateEnum;
};
export type ItemUseOnActorInventoryTransactionActionTypeEnum = "Interact" | "Attack" | "Item Interact";
export type ItemUseOnActorInventoryTransaction = {
  Actions: InventoryTransactionData;
  RuntimeId: ActorRuntimeID;
  ActionType: ItemUseOnActorInventoryTransactionActionTypeEnum;
  Slot: number;
  Hand: HandSlotEnum;
  Item: CerealizerNetworkItemStackDescriptorSerializedData;
  FromPosition: Vec3;
  HitPosition: Vec3;
};
export type LegacySetSlot = {
  ContainerEnum: ContainerEnumNameEnum;
  Slots: number[];
};
export type MinecraftEventingAchievementIdsEnum = "ChestFullOfCobblestone" | "DiamondForYou" | "IronBelly" | "IronMan" | "OnARail" | "Overkill" | "ReturnToSender" | "SniperDuel" | "StayinFrosty" | "TakeInventory" | "MapRoom" | "FreightStation" | "SmeltEverything" | "TasteOfYourOwnMedicine" | "WhenPigsFly" | "Inception" | "ArtificialSelection" | "FreeDiver" | "SpawnTheWither" | "Beaconator" | "GreatView" | "SuperSonic" | "TheEndAgain" | "TreasureHunter" | "ShootingStar" | "FashionShow" | "SelfPublishedAuthor" | "AlternativeFuel" | "SleepWithTheFishes" | "Castaway" | "ImAMarineBiologist" | "SailThe7Seas" | "MeGold" | "Ahoy" | "Atlantis" | "OnePickleTwoPickleSeaPickleFour" | "DoaBarrelRoll" | "Moskstraumen" | "Echolocation" | "WhereHaveYouBeen" | "TopOfTheWorld" | "FruitOnTheLoom" | "SoundTheAlarm" | "BuyLowSellHigh" | "Disenchanted" | "TimeForStew" | "BeeOurGuest" | "TotalBeeLocation" | "StickySituation" | "CoverMeInDebris" | "FloatYourGoat" | "Friend" | "WaxOnWaxOff" | "StriderRiddenInLavaInOverworld" | "GoatHornAcquired" | "JukeboxUsedInMeadows" | "TradedAtWorldHeight" | "SurvivedFallFromWorldHeight" | "SneakCloseToSculkSensor" | "ItSpreads" | "BirthdaySong" | "WithOurPowersCombined" | "PlantingThePast" | "CarefulRestoration" | "Revaulting" | "CraftersCraftingCrafters" | "WhoNeedsRockets" | "OverOverkill" | "HeartTransplanter" | "StayHydrated" | "MobKabob" | "AdventuringTime" | "UhOh" | "GettingWood" | "BenchMaking" | "TimeToMine" | "HotTopic" | "AcquireHardware" | "GettingAnUpgrade" | "MonsterHunter" | "Diamonds" | "PlethoraOfCats" | "WhatGoesAroundComesAround";
export type LegacyTelemetryEventPacketPayloadAchievement = {
  AchievementID: MinecraftEventingAchievementIdsEnum;
};
export type LegacyTelemetryEventPacketPayloadActorDefinition = {
  EventName: ProtocolString;
};
export type LegacyTelemetryEventPacketPayloadBellUsed = {
  ItemId: number;
};
export type LegacyTelemetryEventPacketPayloadBossKilled = {
  BossActorID: bigint;
  PartySize: number;
  BossType: number;
};
export type LegacyTelemetryEventPacketPayloadCauldronUsed = {
  ContentsColor: number;
  ContentsType: number;
  FillLevel: number;
};
export type LegacyTelemetryEventPacketPayloadCodeBuilderRuntimeAction = {
  CodeBuilderRuntimeAction: ProtocolString;
};
export type LegacyTelemetryEventPacketPayloadCodeBuilderScoreboard = {
  ObjectiveName: ProtocolString;
  Score: number;
};
export type MinecraftEventingPOIBlockInteractionTypeEnum = "None" | "Extend" | "Clone" | "Lock" | "Create" | "CreateLocator" | "Rename" | "ItemPlaced" | "ItemRemoved" | "Cooking" | "Dousing" | "Lighting" | "Haystack" | "Filled" | "Emptied" | "AddDye" | "DyeItem" | "ClearItem" | "EnchantArrow" | "CompostItemPlaced" | "RecoveredBonemeal" | "BookPlaced" | "BookOpened" | "Disenchant" | "Repair" | "DisenchantAndRepair";
export type LegacyTelemetryEventPacketPayloadComposterUsed = {
  BlockInteractionType: MinecraftEventingPOIBlockInteractionTypeEnum;
  ItemId: number;
};
export type LegacyTelemetryEventPacketPayloadEmpty = {};
export type MinecraftEventingInteractionTypeEnum = "Breeding" | "Taming" | "Curing" | "Crafted" | "Shearing" | "Milking" | "Trading" | "Feeding" | "Igniting" | "Coloring" | "Naming" | "Leashing" | "Unleashing" | "PetSleep" | "Trusting" | "Commanding" | "Equipping";
export type LegacyTelemetryEventPacketPayloadInteraction = {
  InteractedEntityID: bigint;
  InteractionType: MinecraftEventingInteractionTypeEnum;
  InteractionActorType: number;
  InteractionActorVariant: number;
  InteractionActorColor: number;
};
export type LegacyTelemetryEventPacketPayloadItemUsed = {
  ItemId: number;
  ItemAux: number;
  UseMethod: number;
  Count: number;
};
export type LegacyTelemetryEventPacketPayloadMobBorn = {
  BornBabyEntityType: number;
  BornBabyEntityVariant: number;
  BornBabyColor: number;
};
export type ActorTypeEnum = "Undefined" | "ItemEntity" | "PrimedTnt" | "FallingBlock" | "MovingBlock" | "Experience" | "EyeOfEnder" | "EnderCrystal" | "FireworksRocket" | "FishingHook" | "Chalkboard" | "Painting" | "LeashKnot" | "BoatRideable" | "LightningBolt" | "AreaEffectCloud" | "Balloon" | "Shield" | "Lectern" | "OminousItemSpawner" | "Cushion" | "ChestBoatRideable" | "Mob" | "Npc" | "Agent" | "ArmorStand" | "TripodCamera" | "Player" | "Bee" | "Piglin" | "PiglinBrute" | "Allay" | "PathfinderMob" | "IronGolem" | "SnowGolem" | "WanderingTrader" | "CopperGolem" | "SulfurCube" | "Monster" | "Creeper" | "Slime" | "EnderMan" | "Ghast" | "LavaSlime" | "Blaze" | "Witch" | "Guardian" | "ElderGuardian" | "Dragon" | "Shulker" | "Vindicator" | "IllagerBeast" | "EvocationIllager" | "Vex" | "Pillager" | "ElderGuardianGhost" | "Warden" | "Breeze" | "Creaking" | "Animal" | "Chicken" | "Cow" | "Pig" | "Sheep" | "MushroomCow" | "Rabbit" | "PolarBear" | "Llama" | "Turtle" | "Panda" | "Fox" | "Hoglin" | "Strider" | "Goat" | "Axolotl" | "Frog" | "Camel" | "Sniffer" | "Armadillo" | "HappyGhast" | "TraderLlama" | "WaterAnimal" | "Squid" | "Dolphin" | "Pufferfish" | "Salmon" | "Tropicalfish" | "Fish" | "GlowSquid" | "Tadpole" | "Nautilus" | "TamableAnimal" | "Wolf" | "Ocelot" | "Parrot" | "Cat" | "Ambient" | "Bat" | "UndeadMonster" | "PigZombie" | "WitherBoss" | "Phantom" | "Zoglin" | "CamelHusk" | "ZombieNautilus" | "ZombieMonster" | "Zombie" | "ZombieVillager" | "Husk" | "Drowned" | "ZombieVillagerV2" | "Frostbite" | "Arthropod" | "Spider" | "Silverfish" | "CaveSpider" | "Endermite" | "Minecart" | "MinecartRideable" | "MinecartHopper" | "MinecartTNT" | "MinecartChest" | "MinecartFurnace" | "MinecartCommandBlock" | "SkeletonMonster" | "Skeleton" | "Stray" | "WitherSkeleton" | "Bogged" | "Parched" | "EquineAnimal" | "Horse" | "Donkey" | "Mule" | "SkeletonHorse" | "ZombieHorse" | "Projectile" | "ExperiencePotion" | "ShulkerBullet" | "DragonFireball" | "Snowball" | "ThrownEgg" | "LargeFireball" | "ThrownPotion" | "Enderpearl" | "WitherSkull" | "WitherSkullDangerous" | "SmallFireball" | "LingeringPotion" | "LlamaSpit" | "EvocationFang" | "IceBomb" | "BreezeWindChargeProjectile" | "WindChargeProjectile" | "IceBall" | "AbstractArrow" | "Trident" | "Arrow" | "VillagerBase" | "Villager" | "VillagerV2";
export type LegacyTelemetryEventPacketPayloadMobKilled = {
  InstigatorActorID: bigint;
  TargetActorID: bigint;
  InstigatorSChildActorType: ActorTypeEnum;
  DamageSource: number;
  TradeTier: number;
  TraderName: ProtocolString;
};
export type LegacyTelemetryEventPacketPayloadPiglinBarter = {
  ItemId: number;
  WasTargetingBarteringPlayer: boolean;
};
export type LegacyTelemetryEventPacketPayloadPlayerDied = {
  InstigatorActorID: number;
  InstigatorMobVariant: number;
  DamageSource: number;
  DiedInRaid: boolean;
};
export type LegacyTelemetryEventPacketPayloadPlayerWaxedOrUnwaxedCopper = {
  PlayerWaxedOrUnwaxedCopperBlockID: number;
};
export type LegacyTelemetryEventPacketPayloadPOICauldronUsed = {
  BlockInteractionType: MinecraftEventingPOIBlockInteractionTypeEnum;
  ItemId: number;
};
export type LegacyTelemetryEventPacketPayloadPortalCreated = {
  DimensionID: number;
};
export type LegacyTelemetryEventPacketPayloadPortalUsed = {
  SourceDimensionID: number;
  TargetDimensionID: number;
};
export type LegacyTelemetryEventPacketPayloadRaidUpdate = {
  CurrentWave: number;
  TotalWaves: number;
  Success: boolean;
};
export type LegacyTelemetryEventPacketPayloadSlashCommand = {
  SuccessCount: number;
  ErrorCount: number;
  CommandName: ProtocolString;
  ErrorList: ProtocolString;
};
export type LegacyTelemetryEventPacketPayloadTargetBlockHit = {
  RedstoneLevel: number;
};
export type LevelChunkPacketPayloadSubChunkMetadata = {
  BlobId: bigint;
};
export type GameTypeEnum = "WorldDefault" | "Creative" | "Adventure" | "Default" | "Spectator" | "Undefined";
export type SharedTypesLegacyDifficultyEnum = "Peaceful" | "Easy" | "Normal" | "Hard" | "Count" | "Unknown";
export type EditorWorldTypeEnum = "NonEditor" | "EditorProject" | "EditorTestLevel" | "EditorRealmsUpload";
export type EditorEditorLevelMigrationVersionEnum = "Legacy" | "EditorAchievements";
export type EducationEditionOfferEnum = "None" | "RestOfWorld" | "China_Deprecated";
export type SocialGamePublishSettingEnum = "NoMultiPlay" | "InviteOnly" | "FriendsOnly" | "FriendsOfFriends" | "Public";
export type PlayerPermissionLevelEnum = "Visitor" | "Member" | "Operator" | "Custom";
export type ChatRestrictionLevelEnum = "None" | "Dropped" | "Disabled";
export type ServerEditorConnectionPolicyEnum = "MatchWorldType" | "EditorOnly" | "VanillaOnly" | "Mixed";
export type LevelSettings = {
  Seed: bigint;
  SpawnSettings: SpawnSettings;
  GeneratorType: GeneratorTypeEnum;
  GameType: GameTypeEnum;
  IsHardcore: boolean;
  GameDifficulty: SharedTypesLegacyDifficultyEnum;
  DefaultSpawnBlockPosition: BlockPos;
  AchievementsDisabled: boolean;
  EditorWorldType: EditorWorldTypeEnum;
  IsCreatedInEditor: boolean;
  IsExportedFromEditor: boolean;
  EditorLevelMigrationVersion: EditorEditorLevelMigrationVersionEnum;
  DayCycleStopTime: number;
  EducationEditionOffer: EducationEditionOfferEnum;
  EducationFeaturesEnabled: boolean;
  EducationProductID: ProtocolString;
  RainLevel: number;
  LightningLevel: number;
  HasConfirmedPlatformLockedContent: boolean;
  MultiplayerGameIntent: boolean;
  LANBroadcastIntent: boolean;
  XboxLiveBroadcastSetting: SocialGamePublishSettingEnum;
  PlatformBroadcastSetting: SocialGamePublishSettingEnum;
  CommandsEnabled: boolean;
  TexturePacksRequired: boolean;
  RuleData: GameRulesChangedPacketData;
  Experiments: Experiments;
  HasBonusChestEnabled: boolean;
  StartWithMapEnabled: boolean;
  PlayerPermissions: PlayerPermissionLevelEnum;
  ServerChunkTickRange: number;
  HasLockedBehaviorPack: boolean;
  HasLockedResourcePack: boolean;
  IsFromLockedTemplate: boolean;
  UseMsaGamertagsOnly: boolean;
  IsFromWorldTemplate: boolean;
  IsWorldTemplateOptionLocked: boolean;
  OnlySpawnV1Villagers: boolean;
  PersonaDisabled: boolean;
  CustomSkinsDisabled: boolean;
  EmoteChatMuted: boolean;
  BaseGameVersion: ProtocolString;
  LimitedWorldWidth: number;
  LimitedWorldDepth: number;
  NetherType: boolean;
  EduSharedUriResource: EduSharedUriResource;
  OverrideForceExperimentalGameplay: boolean | undefined;
  ChatRestrictionLevel: ChatRestrictionLevelEnum;
  DisablePlayerInteractions: boolean;
  ServerEditorConnectionPolicy: ServerEditorConnectionPolicyEnum;
  AllowAnonymousBlockDropsInEditorWorlds: boolean;
};
export type LineDataPayload = {
  LineEndLocation: Vec3;
};
export type ServerWaypointGroupActionEnum = "None" | "Add" | "Remove" | "Update";
export type LocatorBarWaypointPayload = {
  GroupHandle: WaypointGroupWaypointHandle;
  ServerWaypointPayload: ServerWaypointPayload;
  ActionFlag: ServerWaypointGroupActionEnum;
};
export type MapDecorationTypeEnum = "MarkerWhite" | "MarkerGreen" | "MarkerRed" | "MarkerBlue" | "XWhite" | "TriangleRed" | "SquareWhite" | "MarkerSign" | "MarkerPink" | "MarkerOrange" | "MarkerYellow" | "MarkerTeal" | "TriangleGreen" | "SmallSquareWhite" | "Mansion" | "Monument" | "NoDraw" | "VillageDesert" | "VillagePlains" | "VillageSavanna" | "VillageSnowy" | "VillageTaiga" | "JungleTemple" | "WitchHut" | "TrialChambers" | "AbandonedCamp" | "BuriedAncientCity" | "BuriedMineshaft" | "DesertPyramid" | "WarmOceanRuins" | "Count";
export type MapDecoration = {
  ImageType: MapDecorationTypeEnum;
  Rotation: number;
  X: number;
  Y: number;
  Label: ProtocolString;
  Color: MceColor;
};
export type MapInfoRequestPacketAnonClientPixelsProxy = {
  Pixel: number;
  Index: number;
};
export type MapItemTrackedActorTypeEnum = "Entity" | "BlockEntity" | "Other";
export type MapItemTrackedActorUniqueId = {
  Type: MapItemTrackedActorTypeEnum;
  EntityID: ActorUniqueID | undefined;
  BlockPosition: BlockPos | undefined;
};
export type MatchmakingStateOptions = {
  TriggeringPlayerName: ProtocolString | undefined;
  TriggeredByLocalPlayer: boolean | undefined;
};
export type MaterialReducerDataEntry = {
  FromItemKey: number;
  ItemIdsAndCounts: MaterialReducerEntryOutput[];
};
export type MaterialReducerEntryOutput = {
  ItemId: number;
  ItemCount: number;
};
export type MceColor = number;
export type MceUUID = string;
export type MemoryMemoryCategoryEnum = "Unknown" | "Invalid_SizeUnknown" | "Actor" | "ActorAnimation" | "ActorRendering" | "BlockTickingQueues" | "Biome_Storage" | "Blobs" | "Cereal" | "CircuitSystem" | "Client" | "Commands" | "DBStorage" | "Debug" | "Documentation" | "ECSSystems" | "FMOD" | "Fonts" | "ImGui" | "Input" | "JsonUI" | "JsonUI_ControlFactory_Json" | "JsonUI_ControlTree" | "JsonUI_ControlTree_ControlElement" | "JsonUI_ControlTree_PopulateDataBinding" | "JsonUI_ControlTree_PopulateFocus" | "JsonUI_ControlTree_PopulateLayout" | "JsonUI_ControlTree_PopulateOther" | "JsonUI_ControlTree_PopulateSprite" | "JsonUI_ControlTree_PopulateText" | "JsonUI_ControlTree_PopulateTTS" | "JsonUI_ControlTree_Visibility" | "JsonUI_CreateUI" | "JsonUI_Defs" | "JsonUI_LayoutManager" | "JsonUI_LayoutManager_RemoveDependencies" | "JsonUI_LayoutManager_InitVariable" | "Languages" | "Level" | "LevelStructures" | "LevelChunk" | "LevelChunkGen" | "LevelChunkGenThreadLocal" | "LightVolumeManager" | "Network" | "Marketplace" | "Material_DragonCompiledDefinition" | "Material_DragonMaterial" | "Material_DragonResource" | "Material_DragonUniformMap" | "Material_RenderMaterial" | "Material_RenderMaterialGroup" | "Material_VariationManager" | "Molang" | "OreUI" | "OreUI_Client" | "Persona_Pieces" | "Persona_Animations" | "Persona_Characters" | "Persona_SkinPacks" | "Persona_Repo" | "Player" | "RenderChunk" | "RenderChunk_IndexBuffer" | "RenderChunk_VertexBuffer" | "Rendering" | "Rendering_BgfxInit" | "Rendering_BgfxStartFrame" | "Rendering_BlockTessellator" | "Rendering_EndFrame" | "Rendering_GraphicsTasksInit" | "Rendering_Library" | "Rendering_PolygonOperatorPool" | "Rendering_PBRTextureData" | "Rendering_RenderRegistry" | "Rendering_Setup" | "Rendering_Vertices" | "RequestLog" | "ResourcePacks" | "Sound" | "SubChunk_BiomeData" | "SubChunk_BlockData" | "SubChunk_LightData" | "Textures" | "WeatherRenderer" | "World_Generator" | "Tasks" | "Test" | "Test_LoadTestTags" | "Scripting" | "Scripting_Runtime" | "Scripting_Context" | "Scripting_Context_Bindings_MC" | "Scripting_Context_Bindings_GT" | "Scripting_Context_Run" | "DataDrivenUI" | "DataDrivenUI_Defs" | "Gameface" | "Gameface_System" | "Gameface_DOM" | "Gameface_CSS" | "Gameface_Display" | "Gameface_TempAllocator" | "Gameface_PoolAllocator" | "Gameface_Dump" | "Gameface_Media" | "Gameface_JSON" | "Gameface_ScriptEngine" | "Gameface_Script" | "Gameface_Layout" | "Executable";
export type MemoryMemoryCategoryCounter = {
  Category: MemoryMemoryCategoryEnum;
  CurrentBytes: bigint;
};
export type MissingBlobData = {
  BlobId: bigint;
  BlobData: ProtocolString;
};
export type MoveActorAbsoluteData = {
  ActorRuntimeID: ActorRuntimeID;
  Header: number;
  Position: Vec3;
  RotationX: number;
  RotationY: number;
  RotationYHead: number;
};
export type MoveActorDeltaData = {
  ActorRuntimeID: ActorRuntimeID;
  NewPositionX: number | undefined;
  NewPositionY: number | undefined;
  NewPositionZ: number | undefined;
  RotationX: number | undefined;
  RotationY: number | undefined;
  RotationYHead: number | undefined;
  IsOnGround: boolean;
  ForceMove: boolean;
  ForceMoveLocalEntity: boolean;
  ForceCompletion: boolean;
  Ticks: bigint;
};
export type MovePlayerTeleportData = {
  TeleportationCause: number;
  SourceActorType: number;
};
export type MultiRecipePayload = {
  MultiRecipeUUID: MceUUID;
  NetId: TypedServerNetIdStructRecipeNetIdTag;
};
export type MusicPlaybackStateStringEnum = "Local" | "Online" | "NotFound" | "Pending";
export type MusicPlaybackFailureEntry = {
  State: MusicPlaybackStateStringEnum;
  Description: ProtocolString;
};
export type NetworkPermissions = {
  ServerAuthSoundEnabled: boolean;
};
export type NormalTransactionData = {
  Actions: InventoryTransactionData;
};
export type PackedItemUseLegacyInventoryTransaction = {
  LegacyRequestID: TypedClientNetIdStructItemStackLegacyRequestIdTagInt32T0;
  LegacySetItemSlots: LegacySetSlot[] | undefined;
  ItemUseTransaction: ItemUseInventoryTransaction;
};
export type PackIdVersion = {
  PackUUID: MceUUID;
  PackVersion: SemVersion;
};
export type PackInfoData = {
  PackIdVersion: PackIdVersion;
  PackSize: bigint;
  ContentKey: ProtocolString;
  SubpackName: ProtocolString;
  ContentIdentity: ContentIdentity;
  HasScripts: boolean;
  IsAddonPack: boolean;
  IsRayTracingCapable: boolean;
  CDNURL: ProtocolString;
};
export type PackInstanceId = {
  PackID: ProtocolString;
  Version: ProtocolString;
  SubPackName: ProtocolString;
};
export type PassengerOfBlockArgumentsEmoteTypeEnum = "Standing" | "Riding" | "Laying";
export type PassengerOfBlockArguments = {
  BlockPos: BlockPos;
  Offset: Vec3;
  Rotation: number;
  RotationLimit: number;
  EmoteType: PassengerOfBlockArgumentsEmoteTypeEnum;
  BlockType: bigint;
  PackUUID: MceUUID;
};
export type PlayerActionTypeEnum = "StartDestroyBlock" | "AbortDestroyBlock" | "StopDestroyBlock" | "GetUpdatedBlock" | "DropItem" | "StartSleeping" | "StopSleeping" | "Respawn" | "StartJump" | "StartSprinting" | "StopSprinting" | "StartSneaking" | "StopSneaking" | "CreativeDestroyBlock" | "ChangeDimensionAck" | "StartGliding" | "StopGliding" | "DenyDestroyBlock" | "CrackBlock" | "ChangeSkin" | "UpdatedEnchantingSeed" | "StartSwimming" | "StopSwimming" | "StartSpinAttack" | "StopSpinAttack" | "InteractWithBlock" | "PredictDestroyBlock" | "ContinueDestroyBlock" | "StartItemUseOn" | "StopItemUseOn" | "HandledTeleport" | "MissedSwing" | "StartCrawling" | "StopCrawling" | "StartFlying" | "StopFlying" | "ClientAckServerData" | "StartUsingItem" | "SwapOffhand" | "Count" | "Unknown";
export type PlayerBlockActionData = {
  PlayerActionType: PlayerActionTypeEnum;
  Position: BlockPos;
  Facing: number;
};
export type PlayerInputTick = {
  InputTick: bigint;
};
export type PlayerListPacketTypeEnum = "Add" | "Remove";
export type BuildPlatformEnum = "Google" | "iOS" | "OSX" | "Amazon" | "GearVR" | "UWP" | "Win32" | "Dedicated" | "tvOS" | "Sony" | "Nintendo" | "Xbox" | "WindowsPhone" | "Linux" | "Unknown";
export type PlayerListPacketPayloadAddEntry = {
  Action: PlayerListPacketTypeEnum;
  UUID: MceUUID;
  ActorUniqueID: ActorUniqueID;
  PlayerName: ProtocolString;
  XBLXUID: ProtocolString;
  PlayFabID: ProtocolString;
  PlatformOnlineID: ProtocolString;
  BuildPlatform: BuildPlatformEnum;
  SerializedSkin: SerializedSkinRef;
  IsTeacher: boolean;
  IsHost: boolean;
  IsSubClient: boolean;
  PlayerColor: MceColor;
};
export type PlayerListPacketPayloadRemoveEntry = {
  Action: PlayerListPacketTypeEnum;
  UUID: MceUUID;
};
export type PlayerLocationPacketPayloadTypeEnum = "PLAYER_LOCATION_COORDINATES" | "PLAYER_LOCATION_HIDE";
export type PlayerLocationPacketPayloadCoordinatesLocation = {
  PacketType: PlayerLocationPacketPayloadTypeEnum;
  Position: Vec3;
};
export type PlayerLocationPacketPayloadHiddenLocation = {
  PacketType: PlayerLocationPacketPayloadTypeEnum;
};
export type PlayerPartyInfo = {
  PartyId: ProtocolString;
  IsPartyLeader: boolean;
};
export type PlayerScoreboardId = {
  PlayerUniqueId: bigint;
};
export type UpdateTypeStringEnum = "ClearOverrides" | "RemoveOverride" | "SetIntOverride" | "SetFloatOverride";
export type PlayerUpdateEntityOverridesPacketPayloadClearOverride = {
  Type: UpdateTypeStringEnum;
};
export type PlayerUpdateEntityOverridesPacketPayloadFloatOverride = {
  Type: UpdateTypeStringEnum;
  Value: number;
};
export type PlayerUpdateEntityOverridesPacketPayloadIntOverride = {
  Type: UpdateTypeStringEnum;
  Value: number;
};
export type PlayerUpdateEntityOverridesPacketPayloadRemoveOverride = {
  Type: UpdateTypeStringEnum;
};
export type PlayerVideoCapturePacketPayloadStartVideoCapture = {
  FrameRate: number;
  FilePrefix: ProtocolString;
};
export type PlayerVideoCapturePacketPayloadStopVideoCapture = {};
export type PositionTrackingId = {
  Value: number;
};
export type PotionMixDataEntry = {
  FromPotionId: number;
  FromItemAux: number;
  ReagentItemId: number;
  ReagentItemAux: number;
  ToPotionId: number;
  ToItemAux: number;
};
export type ScriptModuleMinecraftScriptPrimitiveShapeTypeEnum = "Line" | "Box" | "Sphere" | "Circle" | "Text" | "Arrow" | "Cylinder" | "Pyramid" | "Ellipsoid" | "Cone";
export type PrimitiveShapeDataPayload = {
  NetworkId: bigint;
  ShapeType: ScriptModuleMinecraftScriptPrimitiveShapeTypeEnum | undefined;
  Location: Vec3 | undefined;
  Scale: number | undefined;
  Rotation: Vec3 | undefined;
  TotalTimeLeft: number | undefined;
  MaximumRenderDistance: number | undefined;
  Color: MceColor | undefined;
  DimensionID: DimensionType | undefined;
  AttachedToEntityID: ActorUniqueID | undefined;
  ExtraShapeData: "None";
} | {
  NetworkId: bigint;
  ShapeType: ScriptModuleMinecraftScriptPrimitiveShapeTypeEnum | undefined;
  Location: Vec3 | undefined;
  Scale: number | undefined;
  Rotation: Vec3 | undefined;
  TotalTimeLeft: number | undefined;
  MaximumRenderDistance: number | undefined;
  Color: MceColor | undefined;
  DimensionID: DimensionType | undefined;
  AttachedToEntityID: ActorUniqueID | undefined;
  ExtraShapeData: "ArrowDataPayload";
  ArrowEndLocation: Vec3 | undefined;
  ArrowHeadLength: number | undefined;
  ArrowHeadRadius: number | undefined;
  NumSegments: number | undefined;
} | {
  NetworkId: bigint;
  ShapeType: ScriptModuleMinecraftScriptPrimitiveShapeTypeEnum | undefined;
  Location: Vec3 | undefined;
  Scale: number | undefined;
  Rotation: Vec3 | undefined;
  TotalTimeLeft: number | undefined;
  MaximumRenderDistance: number | undefined;
  Color: MceColor | undefined;
  DimensionID: DimensionType | undefined;
  AttachedToEntityID: ActorUniqueID | undefined;
  ExtraShapeData: "TextDataPayload";
  Text: ProtocolString;
  UseRotation: boolean;
  BackgroundColor: MceColor | undefined;
  LineGapHeight: number;
  DepthTest: boolean;
  ShowBackface: boolean;
  ShowTextBackface: boolean;
} | {
  NetworkId: bigint;
  ShapeType: ScriptModuleMinecraftScriptPrimitiveShapeTypeEnum | undefined;
  Location: Vec3 | undefined;
  Scale: number | undefined;
  Rotation: Vec3 | undefined;
  TotalTimeLeft: number | undefined;
  MaximumRenderDistance: number | undefined;
  Color: MceColor | undefined;
  DimensionID: DimensionType | undefined;
  AttachedToEntityID: ActorUniqueID | undefined;
  ExtraShapeData: "BoxDataPayload";
  BoxBound: Vec3;
} | {
  NetworkId: bigint;
  ShapeType: ScriptModuleMinecraftScriptPrimitiveShapeTypeEnum | undefined;
  Location: Vec3 | undefined;
  Scale: number | undefined;
  Rotation: Vec3 | undefined;
  TotalTimeLeft: number | undefined;
  MaximumRenderDistance: number | undefined;
  Color: MceColor | undefined;
  DimensionID: DimensionType | undefined;
  AttachedToEntityID: ActorUniqueID | undefined;
  ExtraShapeData: "LineDataPayload";
  LineEndLocation: Vec3;
} | {
  NetworkId: bigint;
  ShapeType: ScriptModuleMinecraftScriptPrimitiveShapeTypeEnum | undefined;
  Location: Vec3 | undefined;
  Scale: number | undefined;
  Rotation: Vec3 | undefined;
  TotalTimeLeft: number | undefined;
  MaximumRenderDistance: number | undefined;
  Color: MceColor | undefined;
  DimensionID: DimensionType | undefined;
  AttachedToEntityID: ActorUniqueID | undefined;
  ExtraShapeData: "SphereDataPayload";
  NumSegments: number;
} | {
  NetworkId: bigint;
  ShapeType: ScriptModuleMinecraftScriptPrimitiveShapeTypeEnum | undefined;
  Location: Vec3 | undefined;
  Scale: number | undefined;
  Rotation: Vec3 | undefined;
  TotalTimeLeft: number | undefined;
  MaximumRenderDistance: number | undefined;
  Color: MceColor | undefined;
  DimensionID: DimensionType | undefined;
  AttachedToEntityID: ActorUniqueID | undefined;
  ExtraShapeData: "CylinderDataPayload";
  RadiusX: Vec2;
  RadiusZ: Vec2;
  Height: number;
  NumSegments: number;
} | {
  NetworkId: bigint;
  ShapeType: ScriptModuleMinecraftScriptPrimitiveShapeTypeEnum | undefined;
  Location: Vec3 | undefined;
  Scale: number | undefined;
  Rotation: Vec3 | undefined;
  TotalTimeLeft: number | undefined;
  MaximumRenderDistance: number | undefined;
  Color: MceColor | undefined;
  DimensionID: DimensionType | undefined;
  AttachedToEntityID: ActorUniqueID | undefined;
  ExtraShapeData: "PyramidDataPayload";
  Width: number;
  Depth: number | undefined;
  Height: number;
} | {
  NetworkId: bigint;
  ShapeType: ScriptModuleMinecraftScriptPrimitiveShapeTypeEnum | undefined;
  Location: Vec3 | undefined;
  Scale: number | undefined;
  Rotation: Vec3 | undefined;
  TotalTimeLeft: number | undefined;
  MaximumRenderDistance: number | undefined;
  Color: MceColor | undefined;
  DimensionID: DimensionType | undefined;
  AttachedToEntityID: ActorUniqueID | undefined;
  ExtraShapeData: "EllipsoidDataPayload";
  Radii: Vec3;
  SegmentsPerAxis: number;
} | {
  NetworkId: bigint;
  ShapeType: ScriptModuleMinecraftScriptPrimitiveShapeTypeEnum | undefined;
  Location: Vec3 | undefined;
  Scale: number | undefined;
  Rotation: Vec3 | undefined;
  TotalTimeLeft: number | undefined;
  MaximumRenderDistance: number | undefined;
  Color: MceColor | undefined;
  DimensionID: DimensionType | undefined;
  AttachedToEntityID: ActorUniqueID | undefined;
  ExtraShapeData: "ConeDataPayload";
  Radii: Vec2;
  Height: number;
  NumSegments: number;
};
export type PropertySyncData = {
  IntEntriesList: PropertySyncDataPropertySyncIntEntry[];
  FloatEntriesList: PropertySyncDataPropertySyncFloatEntry[];
};
export type PropertySyncDataPropertySyncFloatEntry = {
  PropertyIndex: number;
  Data: number;
};
export type PropertySyncDataPropertySyncIntEntry = {
  PropertyIndex: number;
  Data: number;
};
export type PyramidDataPayload = {
  Width: number;
  Depth: number | undefined;
  Height: number;
};
export type RemoveScore = {
  Action: ScorePacketEntryActionStringEnum;
  ScoreboardId: ScoreboardId;
  ObjectiveName: ProtocolString | undefined;
};
export type ResourcePackResponseStringEnum = "Cancel" | "Downloading" | "DownloadingFinished" | "ResourcePackStackFinished";
export type ResourcePackClientResponsePacketPayloadCancel = {
  ResponseType: ResourcePackResponseStringEnum;
};
export type ResourcePackClientResponsePacketPayloadDownloading = {
  ResponseType: ResourcePackResponseStringEnum;
  DownloadingPacks: ProtocolString[];
};
export type ResourcePackClientResponsePacketPayloadDownloadingFinished = {
  ResponseType: ResourcePackResponseStringEnum;
};
export type ResourcePackClientResponsePacketPayloadResourcePackStackFinished = {
  ResponseType: ResourcePackResponseStringEnum;
};
export type ScoreboardId = bigint;
export type ScoreboardIdentityPacketInfo = {
  ScoreboardId: ScoreboardId;
  PlayerUniqueId: bigint | undefined;
};
export type SemVersion = {
  Version: ProtocolString;
};
export type CommandPermissionLevelEnum = "Any" | "GameDirectors" | "Admin" | "Host" | "Owner" | "Internal";
export type SerializedAbilitiesData = {
  TargetPlayerRawId: bigint;
  PlayerPermissions: PlayerPermissionLevelEnum;
  CommandPermissions: CommandPermissionLevelEnum;
  Layers: SerializedAbilitiesDataSerializedLayer[];
};
export type SerializedAbilitiesDataSerializedLayer = {
  SerializedLayer: number;
  AbilitiesSet: number;
  AbilityValues: number;
  FlySpeed: number;
  VerticalFlySpeed: number;
  WalkSpeed: number;
};
export type SerializedNoiseBlockSpecifier = {
  Noise: ProtocolString;
  Threshold: number;
  Range: SharedTypesFloatRange;
  Block: number;
};
export type SharedTypesPersonaPieceTypeEnum = "Unknown" | "Skeleton" | "Body" | "Skin" | "Bottom" | "Feet" | "Dress" | "Top" | "High_Pants" | "Hands" | "Outerwear" | "FacialHair" | "Mouth" | "Eyes" | "Hair" | "Hood" | "Back" | "FaceAccessory" | "Head" | "Legs" | "LeftLeg" | "RightLeg" | "Arms" | "LeftArm" | "RightArm" | "Capes" | "ClassicSkin" | "Emote" | "CoCo" | "Unsupported";
export type SerializedPersonaPieceHandle = {
  PieceId: ProtocolString;
  PieceType: SharedTypesPersonaPieceTypeEnum;
  PackId: MceUUID;
  IsDefaultPiece: boolean;
  ProductId: ProtocolString;
};
export type SharedTypesPersonaArmSizeTypeEnum = "Slim" | "Wide";
export type TrustedSkinFlagStringEnum = "Unset" | "False" | "True";
export type SerializedSkinRef = {
  ID: ProtocolString;
  ResourcePatch: ProtocolString;
  ImageData: SkinImage;
  AnimatedImageData: AnimatedImageData[];
  CapeImageData: SkinImage;
  GeometryData: ProtocolString;
  GeometryDataMinEngineVersion: ProtocolString;
  AnimationData: ProtocolString;
  CapeID: ProtocolString;
  FullID: ProtocolString;
  ArmSize: SharedTypesPersonaArmSizeTypeEnum;
  SkinColor: MceColor;
  PersonaPieces: SerializedPersonaPieceHandle[];
  PieceTintColors: {
  key: ProtocolString;
  value: TintMapColor;
}[];
  IsPremium: boolean;
  IsPersona: boolean;
  IsPersonaCapeOnClassicSkin: boolean;
  IsPrimaryUser: boolean;
  OverridesPlayerAppearance: boolean;
  TrustedSkinFlag: TrustedSkinFlagStringEnum;
  ProfileHash: ProtocolString;
};
export type ServerBlockProperty = {
  BlockName: ProtocolString;
  BlockDefinition: NBT;
};
export type ServerConfigurationClientStoreEntryPointConfiguration = {
  StoreId: ProtocolString;
  StoreName: ProtocolString;
};
export type ServerConfigurationGatheringsConfigurationJoinInfo = {
  ExperienceId: MceUUID;
  ExperienceName: ProtocolString;
  WorldId: MceUUID | undefined;
  WorldName: ProtocolString | undefined;
  CreatorId: ProtocolString;
  TargetId: MceUUID | undefined;
  ScenarioId: ProtocolString | undefined;
  ServerId: ProtocolString | undefined;
};
export type ServerConfigurationManagedChatJoinInfo = {
  Enabled: boolean;
};
export type ServerConfigurationPresenceConfiguration = {
  RichPresenceId: ProtocolString | undefined;
};
export type ServerConfigurationServerConfigurationJoinInfo = {
  Gathering: ServerConfigurationGatheringsConfigurationJoinInfo | undefined;
  ClientStoreEntryPoint: ServerConfigurationClientStoreEntryPointConfiguration | undefined;
  Presence: ServerConfigurationPresenceConfiguration | undefined;
  ManagedChat: ServerConfigurationManagedChatJoinInfo | undefined;
};
export type ServerSoundHandle = bigint;
export type ServerWaypointPayload = {
  UpdateFlag: number;
  IsVisible: boolean | undefined;
  WorldPosition: WorldPosition | undefined;
  TexturePath: ProtocolString | undefined;
  IconSize: Vec2 | undefined;
  Color: MceColor | undefined;
  ClientPositionAuthority: boolean | undefined;
  ActorUniqueID: ActorUniqueID | undefined;
};
export type ShapedRecipePayload = {
  RecipeId: ProtocolString;
  Width: number;
  Height: number;
  Ingredients: CerealizerRecipeIngredientSerializedData[];
  Results: CerealizerNetworkItemInstanceDescriptorSerializedData[];
  UUID: MceUUID;
  Tag: ProtocolString;
  Priority: number;
  AssumeSymmetry: boolean;
  UnlockingRequirement: CerealizerRecipeUnlockingRequirementSerializedData | undefined;
  NetId: TypedServerNetIdStructRecipeNetIdTag;
};
export type ShapelessRecipePayload = {
  RecipeId: ProtocolString;
  Ingredients: CerealizerRecipeIngredientSerializedData[];
  Results: CerealizerNetworkItemInstanceDescriptorSerializedData[];
  UUID: MceUUID;
  Tag: ProtocolString;
  Priority: number;
  UnlockingRequirement: CerealizerRecipeUnlockingRequirementSerializedData | undefined;
  NetId: TypedServerNetIdStructRecipeNetIdTag;
};
export type SharedTypesFloatRange = {
  Min: number;
  Max: number;
};
export type SharedTypesV121120CameraAimAssistPresetDefinition = {
  Identifier: ProtocolString;
  ExclusionSettings: SharedTypesV121120CameraAimAssistPresetExclusionDefinition;
  LiquidTargetingList: ProtocolString[];
  ItemSettings: {
  key: ProtocolString;
  value: ProtocolString;
}[];
  DefaultItemSettings: ProtocolString | undefined;
  HandSettings: ProtocolString | undefined;
};
export type SharedTypesV121120CameraAimAssistPresetExclusionDefinition = {
  Blocks: ProtocolString[];
  Entities: ProtocolString[];
  BlockTags: ProtocolString[];
  EntityTypeFamilies: ProtocolString[];
};
export type SharedTypesV12150CameraAimAssistCategoryDefinition = {
  Name: ProtocolString;
  Priorities: SharedTypesV12150CameraAimAssistCategoryPriorities;
};
export type SharedTypesV12150CameraAimAssistCategoryPriorities = {
  Entities: {
  key: ProtocolString;
  value: number;
}[];
  Blocks: {
  key: ProtocolString;
  value: number;
}[];
  BlockTags: {
  key: ProtocolString;
  value: number;
}[];
  EntityTypeFamilies: {
  key: ProtocolString;
  value: number;
}[];
  EntityDefault: number | undefined;
  BlockDefault: number | undefined;
};
export type CameraAimAssistTargetModeEnum = "angle" | "distance";
export type SharedTypesV12150CameraAimAssistCommandPresetDefinition = {
  PresetId: ProtocolString | undefined;
  TargetMode: CameraAimAssistTargetModeEnum | undefined;
  ViewAngle: Vec2 | undefined;
  Distance: number | undefined;
};
export type SharedTypesV1260CameraSplineControlPoint = {
  Position: Vec3;
};
export type SharedTypesV1260CameraSplineDefinition = {
  Name: ProtocolString;
  TotalTime: number;
  SplineType: ProtocolString;
  ControlPoints: SharedTypesV1260CameraSplineControlPoint[];
  ProgressKeyFrames: SharedTypesV1260CameraSplineProgressKeyFrame[];
  RotationKeyFrames: SharedTypesV1260CameraSplineRotationKeyFrame[];
};
export type SharedTypesV1260CameraSplineProgressKeyFrame = {
  Progress: number;
  Time: number;
  Easing: EasingTypeStringEnum | undefined;
};
export type SharedTypesV1260CameraSplineRotationKeyFrame = {
  Rotation: Vec3;
  Time: number;
  Easing: EasingTypeStringEnum | undefined;
};
export type SharedTypesV12630NoiseDescriptor = {
  Name: ProtocolString;
  FirstOctave: number;
  Amplitudes: number[];
};
export type SharedTypesV12190CameraPresetAudioListenerEnum = "Camera" | "Player";
export type ControlSchemeSchemeEnum = "locked_player_relative_strafe" | "camera_relative" | "camera_relative_strafe" | "player_relative" | "player_relative_strafe";
export type SharedTypesV12650CameraPreset = {
  Name: ProtocolString;
  InheritFrom: ProtocolString;
  PosX: number | undefined;
  PosY: number | undefined;
  PosZ: number | undefined;
  RotX: number | undefined;
  RotY: number | undefined;
  RotationSpeed: number | undefined;
  SnapToTarget: boolean | undefined;
  HorizontalRotationLimit: Vec2 | undefined;
  VerticalRotationLimit: Vec2 | undefined;
  ContinueTargeting: boolean | undefined;
  BlockListeningRadius: number | undefined;
  ViewOffset: Vec2 | undefined;
  EntityOffset: Vec3 | undefined;
  Radius: number | undefined;
  YawLimitMin: number | undefined;
  YawLimitMax: number | undefined;
  Listener: SharedTypesV12190CameraPresetAudioListenerEnum | undefined;
  PlayerEffects: boolean | undefined;
  AimAssist: SharedTypesV12150CameraAimAssistCommandPresetDefinition | undefined;
  ControlScheme: ControlSchemeSchemeEnum | undefined;
  ApplyInheritedStartingRotation: boolean;
  StartingRotation: Vec2 | undefined;
};
export type ShortTag = {
  Data: number;
};
export type SkinImage = {
  Width: number;
  Height: number;
  ImageBytes: number[];
};
export type SmithingTransformRecipePayload = {
  RecipeId: ProtocolString;
  TemplateIngredient: CerealizerRecipeIngredientSerializedData;
  BaseIngredient: CerealizerRecipeIngredientSerializedData;
  AdditionIngredient: CerealizerRecipeIngredientSerializedData;
  Result: CerealizerNetworkItemInstanceDescriptorSerializedData;
  Tag: ProtocolString;
  NetId: TypedServerNetIdStructRecipeNetIdTag;
};
export type SmithingTrimRecipePayload = {
  RecipeId: ProtocolString;
  TemplateIngredient: CerealizerRecipeIngredientSerializedData;
  BaseIngredient: CerealizerRecipeIngredientSerializedData;
  AdditionIngredient: CerealizerRecipeIngredientSerializedData;
  Tag: ProtocolString;
  NetId: TypedServerNetIdStructRecipeNetIdTag;
};
export type SocialEventsServerTelemetryData = {
  ServerId: ProtocolString;
  ScenarioId: ProtocolString;
  WorldId: ProtocolString;
  OwnerId: ProtocolString;
};
export type SoundAttachOptions = {
  EntityToAttachToID: ActorRuntimeID;
};
export type SoundDataEventTypeEnum = "Stop" | "SetVolume" | "SetPitch" | "Fade" | "SeekTo" | "Pause" | "Resume";
export type SoundDataEventFade = {
  Type: SoundDataEventTypeEnum;
  Duration: number;
  TargetVolume: number;
};
export type SoundDataEventPause = {
  Type: SoundDataEventTypeEnum;
};
export type SoundDataEventResume = {
  Type: SoundDataEventTypeEnum;
};
export type SoundDataEventSeekTo = {
  Type: SoundDataEventTypeEnum;
  Seconds: number;
};
export type SoundDataEventSetPitch = {
  Type: SoundDataEventTypeEnum;
  Pitch: number;
};
export type SoundDataEventSetVolume = {
  Type: SoundDataEventTypeEnum;
  Volume: number;
};
export type SoundDataEventStop = {
  Type: SoundDataEventTypeEnum;
};
export type SpawnBiomeTypeEnum = "Default" | "UserDefined";
export type SpawnSettings = {
  SpawnBiomeType: SpawnBiomeTypeEnum;
  UserDefinedBiomeName: ProtocolString;
  Dimension: number;
};
export type SphereDataPayload = {
  NumSegments: number;
};
export type StringTag = {
  Data: ProtocolString;
};
export type StructureBlockTypeEnum = "Data" | "Save" | "Load" | "Corner" | "Invalid" | "Export";
export type StructureRedstoneSaveModeEnum = "SavesToMemory" | "SavesToDisk";
export type StructureEditorData = {
  StructureName: BedrockSafetyRedactableString;
  DataField: ProtocolString;
  ShouldIncludePlayers: boolean;
  ShouldShowBoundingBox: boolean;
  StructureBlockType: StructureBlockTypeEnum;
  StructureSettings: StructureSettings;
  RedstoneSaveMode: StructureRedstoneSaveModeEnum;
};
export type RotationEnum = "None" | "Clockwise90" | "Clockwise180" | "CounterClockwise90";
export type MirrorEnum = "None" | "X" | "Z" | "XZ";
export type AnimationModeEnum = "None" | "Layers" | "Blocks";
export type StructureSettings = {
  StructurePaletteName: ProtocolString;
  ShouldIgnoreEntities: boolean;
  ShouldIgnoreBlocks: boolean;
  ShouldAllowNonTickingPlayerAndTickingAreaChunks: boolean;
  StructureSize: BlockPos;
  StructureOffset: BlockPos;
  LastEditPlayer: ActorUniqueID;
  Rotation: RotationEnum;
  Mirror: MirrorEnum;
  AnimationMode: AnimationModeEnum;
  AnimationSeconds: number;
  IntegrityValue: number;
  IntegritySeed: number;
  RotationPivot: Vec3;
};
export type SubChunkPacketPayloadHeightMapDataTypeEnum = "NoData" | "HasData" | "AllTooHigh" | "AllTooLow" | "AllCopied";
export type SubChunkPacketPayloadHeightmapData = {
  HeightMapType: SubChunkPacketPayloadHeightMapDataTypeEnum;
  SubchunkHeightMap: number[][] | undefined;
  RenderHeightMapType: SubChunkPacketPayloadHeightMapDataTypeEnum;
  SubchunkRenderHeightMap: number[][] | undefined;
};
export type SubChunkPacketPayloadSubChunkRequestResultEnum = "Undefined" | "Success" | "LevelChunkDoesntExist" | "WrongDimension" | "PlayerDoesntExist" | "IndexOutOfBounds" | "SuccessAllAir";
export type SubChunkPacketPayloadSubChunkPacketData = {
  SubChunkPosOffset: SubChunkPacketPayloadSubChunkPosOffset;
  SubChunkRequestResult: SubChunkPacketPayloadSubChunkRequestResultEnum;
  SerializedSubChunk: ProtocolString | undefined;
  HeightMapData: SubChunkPacketPayloadHeightmapData;
  BlobId: bigint | undefined;
};
export type SubChunkPacketPayloadSubChunkPosOffset = {
  SubchunkOffsetX: number;
  SubchunkOffsetY: number;
  SubchunkOffsetZ: number;
};
export type SubChunkPos = {
  SubchunkPositionX: number;
  SubchunkPositionY: number;
  SubchunkPositionZ: number;
};
export type SyncedAttribute = {
  AttributeName: ProtocolString;
  MinValue: number;
  CurrentValue: number;
  MaxValue: number;
};
export type SyncedPlayerMovementSettings = {
  RewindHistorySize: number;
  ServerAuthoritativeBlockBreaking: boolean;
};
export type SynchedActorDataCopyableDataList = {
  Data: DataItemEntry[];
};
export type SyncWorldClocksPacketPayloadAddTimeMarkerData = {
  ClockId: bigint;
  TimeMarkers: TimeMarkerData[];
};
export type SyncWorldClocksPacketPayloadInitializeRegistryData = {
  ClockData: WorldClockData[];
};
export type SyncWorldClocksPacketPayloadRemoveTimeMarkerData = {
  ClockId: bigint;
  TimeMarkerIds: bigint[];
};
export type SyncWorldClocksPacketPayloadSyncStateData = {
  ClockData: SyncWorldClockStateData[];
};
export type SyncWorldClockStateData = {
  ClockId: bigint;
  Time: number;
  IsPaused: boolean;
};
export type TextDataPayload = {
  Text: ProtocolString;
  UseRotation: boolean;
  BackgroundColor: MceColor | undefined;
  LineGapHeight: number;
  DepthTest: boolean;
  ShowBackface: boolean;
  ShowTextBackface: boolean;
};
export type TextPacketTypeEnum = "raw" | "chat" | "translate" | "popup" | "jukeboxPopup" | "tip" | "systemMessage" | "whisper" | "announcement" | "textObjectWhisper" | "textObject" | "textObjectAnnouncement";
export type TextPacketPayloadAuthorAndMessage = {
  MessageType: TextPacketTypeEnum;
  PlayerName: ProtocolString;
  Message: ProtocolString;
};
export type TextPacketPayloadMessageAndParams = {
  MessageType: TextPacketTypeEnum;
  Message: ProtocolString;
  ParameterList: ProtocolString[];
  Queue: boolean;
};
export type TextPacketPayloadMessageOnly = {
  MessageType: TextPacketTypeEnum;
  Message: ProtocolString;
};
export type TimeMarkerData = {
  Id: bigint;
  Name: ProtocolString;
  Time: number;
  Period: number | undefined;
};
export type TintMapColor = {
  Colors: MceColor[];
};
export type TransferPlayerUIOptions = {
  TitleText: ProtocolString | undefined;
  BodyText: ProtocolString | undefined;
  TitleVisible: boolean | undefined;
  BodyVisible: boolean | undefined;
  CancelButtonText: ProtocolString | undefined;
  CancelButtonVisible: boolean | undefined;
  CancelButtonDelaySeconds: number | undefined;
};
export type TrimMaterial = {
  MaterialId: ProtocolString;
  Color: ProtocolString;
  ItemName: ProtocolString;
};
export type TrimPattern = {
  ItemName: ProtocolString;
  PatternId: ProtocolString;
};
export type TypedClientNetIdStructItemStackLegacyRequestIdTagInt32T0 = {
  ID: number;
};
export type TypedClientNetIdStructItemStackRequestIdTagInt32T0 = {
  ID: number;
};
export type TypedServerNetIdStructCreativeItemNetIdTag = {
  ID: number;
};
export type TypedServerNetIdStructItemStackNetIdTagInt32T0 = {
  ID: number;
};
export type TypedServerNetIdStructRecipeNetIdTag = {
  RawId: number;
};
export type UpdateSubChunkBlocksChangedInfo = {
  BlocksChangedStandards: UpdateSubChunkNetworkBlockInfo[];
  BlocksChangedExtras: UpdateSubChunkNetworkBlockInfo[];
};
export type UpdateSubChunkNetworkBlockInfo = {
  Pos: BlockPos;
  RuntimeId: number;
  UpdateFlags: number;
  SyncMessageEntityUniqueID: bigint;
  SyncMessageMessage: number;
};
export type Vec2 = {
  X: number;
  Y: number;
};
export type Vec3 = {
  X: number;
  Y: number;
  Z: number;
};
export type VoxelShapesRegistryHandle = {
  Value: number;
};
export type VoxelShapesSerializableCells = {
  XSize: number;
  YSize: number;
  ZSize: number;
  Storage: number[];
};
export type VoxelShapesSerializableVoxelShape = {
  Cells: VoxelShapesSerializableCells;
  XCoordinates: number[];
  YCoordinates: number[];
  ZCoordinates: number[];
};
export type WaypointGroupWaypointHandle = {
  UUID: MceUUID;
};
export type WebSocketPacketData = {
  WebsocketServerURI: ProtocolString;
};
export type WorldClockData = {
  Id: bigint;
  Name: ProtocolString;
  Time: number;
  IsPaused: boolean;
  TimeMarkers: TimeMarkerData[];
};
export type WorldPosition = {
  Position: Vec3;
  DimensionType: DimensionType;
};
export type ActorEventEnum = "NONE" | "JUMP" | "HURT" | "DEATH" | "START_ATTACKING" | "STOP_ATTACKING" | "TAMING_FAILED" | "TAMING_SUCCEEDED" | "SHAKE_WETNESS" | "EAT_GRASS" | "FISHHOOK_BUBBLE" | "FISHHOOK_FISHPOS" | "FISHHOOK_HOOKTIME" | "FISHHOOK_TEASE" | "SQUID_FLEEING" | "ZOMBIE_CONVERTING" | "PLAY_AMBIENT" | "SPAWN_ALIVE" | "START_OFFER_FLOWER" | "STOP_OFFER_FLOWER" | "LOVE_HEARTS" | "VILLAGER_ANGRY" | "VILLAGER_HAPPY" | "WITCH_HAT_MAGIC" | "FIREWORKS_EXPLODE" | "IN_LOVE_HEARTS" | "SILVERFISH_MERGE_ANIM" | "GUARDIAN_ATTACK_SOUND" | "DRINK_POTION" | "THROW_POTION" | "PRIME_TNTCART" | "PRIME_CREEPER" | "AIR_SUPPLY" | "DEPRECATED_ADD_PLAYER_LEVELS" | "GUARDIAN_MINING_FATIGUE" | "AGENT_SWING_ARM" | "DRAGON_START_DEATH_ANIM" | "GROUND_DUST" | "SHAKE" | "FEED" | "BABY_AGE" | "INSTANT_DEATH" | "NOTIFY_TRADE" | "LEASH_DESTROYED" | "CARAVAN_UPDATED" | "TALISMAN_ACTIVATE" | "DEPRECATED_UPDATE_STRUCTURE_FEATURE" | "PLAYER_SPAWNED_MOB" | "PUKE" | "UPDATE_STACK_SIZE" | "START_SWIMMING" | "BALLOON_POP" | "TREASURE_HUNT" | "SUMMON_AGENT" | "FINISHED_CHARGING_ITEM" | "ACTOR_GROW_UP" | "VIBRATION_DETECTED" | "DRINK_MILK" | "SHAKE_WETNESS_STOP" | "KINETIC_DAMAGE_DEALT" | "HURT_WITHOUT_RECEIVING_DAMAGE";
export type ActorEvent = {
  TargetRuntimeID: ActorRuntimeID;
  EventID: ActorEventEnum;
  Data: number;
  FireAtPosition: Vec3 | undefined;
};
export type ActorPickRequest = {
  ActorID: bigint;
  MaxSlots: number;
  WithData: boolean;
};
export type AddActor = {
  TargetActorID: ActorUniqueID;
  TargetRuntimeID: ActorRuntimeID;
  ActorType: ProtocolString;
  Position: Vec3;
  Velocity: Vec3;
  Rotation: Vec2;
  YHeadRotation: number;
  YBodyRotation: number;
  AttributesList: SyncedAttribute[];
  ActorData: SynchedActorDataCopyableDataList;
  SynchedProperties: PropertySyncData;
  ActorLinks: ActorLink[];
  PassengerBlockData: PassengerOfBlockArguments | undefined;
};
export type AddBehaviorTree = {
  BehaviorTreeStructureJSON: ProtocolString;
};
export type AddItemActor = {
  TargetActorID: ActorUniqueID;
  TargetRuntimeID: ActorRuntimeID;
  Item: CerealizerNetworkItemStackDescriptorSerializedData;
  Position: Vec3;
  Velocity: Vec3;
  EntityData: SynchedActorDataCopyableDataList;
  IsFromFishing: boolean;
};
export type AddPainting = {
  TargetActorID: ActorUniqueID;
  TargetRuntimeID: ActorRuntimeID;
  Position: Vec3;
  Direction: number;
  Motif: ProtocolString;
};
export type AddPlayer = {
  UUID: MceUUID;
  PlayerName: ProtocolString;
  TargetRuntimeID: ActorRuntimeID;
  PlatformChatId: ProtocolString;
  Position: Vec3;
  Velocity: Vec3;
  Rotation: Vec2;
  YHeadRotation: number;
  CarriedItem: CerealizerNetworkItemStackDescriptorSerializedData;
  PlayerGameType: GameTypeEnum;
  EntityData: SynchedActorDataCopyableDataList;
  SynchedProperties: PropertySyncData;
  AbilitiesData: SerializedAbilitiesData;
  ActorLinks: ActorLink[];
  PassengerBlockData: PassengerOfBlockArguments | undefined;
  DeviceId: ProtocolString;
  BuildPlatform: BuildPlatformEnum;
};
export type AgentActionTypeEnum = "Attack" | "Collect" | "Destroy" | "DetectRedstone" | "DetectObstacle" | "Drop" | "DropAll" | "Inspect" | "InspectData" | "InspectItemCount" | "InspectItemDetail" | "InspectItemSpace" | "Interact" | "Move" | "PlaceBlock" | "Till" | "TransferItemTo" | "Turn";
export type AgentActionEvent = {
  RequestId: ProtocolString;
  Action: AgentActionTypeEnum;
  Response: ProtocolString;
};
export type AgentAnimationEnum = "ArmSwing" | "Shrug";
export type AgentAnimation = {
  AgentAnimation: AgentAnimationEnum;
  RuntimeId: ActorRuntimeID;
};
export type AnimateEntity = {
  MAnimation: ProtocolString;
  MNextState: ProtocolString;
  MStopExpression: ProtocolString;
  MStopExpressionVersion: number;
  MController: ProtocolString;
  MBlendOutTime: number;
  MRuntimeIds: ActorRuntimeID[];
};
export type AnimatePacketPayloadActionEnum = "NoAction" | "Swing" | "WakeUp" | "CriticalHit" | "MagicCriticalHit";
export type ActorSwingSourceStringEnum = "None" | "Build" | "Mine" | "Interact" | "Attack" | "UseItem" | "ThrowItem" | "DropItem" | "Event";
export type Animate = {
  Action: AnimatePacketPayloadActionEnum;
  TargetActorRuntimeID: ActorRuntimeID;
  Data: number;
  SwingSource: ActorSwingSourceStringEnum | undefined;
  Hand: HandSlotEnum;
};
export type AnvilDamage = {
  BlockPosition: BlockPos;
};
export type AutomationClientConnect = {
  WebSocketData: WebSocketPacketData;
};
export type AvailableActorIdentifiers = {
  IdentifierList: NBT;
};
export type AvailableCommands = {
  EnumValues: ProtocolString[];
  ChainedSubcommandValues: ProtocolString[];
  PostFixes: ProtocolString[];
  EnumData: AvailableCommandsPacketPayloadEnumData[];
  ChainedSubcommandData: AvailableCommandsPacketPayloadChainedSubcommandData[];
  Commands: AvailableCommandsPacketPayloadCommandData[];
  SoftEnums: AvailableCommandsPacketPayloadSoftEnumData[];
  Constraints: AvailableCommandsPacketPayloadConstrainedValueData[];
};
export type AwardAchievement = {
  AchievementID: number;
};
export type BiomeDefinitionList = {
  MapOfBiomeNamesToData: {
  key: number;
  value: BiomeDefinitionData;
}[];
  StringList: BiomeStringList;
};
export type BlockActorData = {
  BlockPosition: BlockPos;
  ActorDataTags: NBT;
};
export type BlockEvent = {
  BlockPosition: BlockPos;
  EventType: number;
  EventValue: number;
};
export type BlockPickRequest = {
  Position: BlockPos;
  WithData: boolean;
  MaxSlots: number;
};
export type BookEdit = {
  BookSlot: number;
  Operation: "ReplacePage";
  PageIndex: number;
  PageText: ProtocolString;
  PhotoName: ProtocolString;
} | {
  BookSlot: number;
  Operation: "AddPage";
  PageIndex: number;
  PageText: ProtocolString;
  PhotoName: ProtocolString;
} | {
  BookSlot: number;
  Operation: "DeletePage";
  PageIndex: number;
} | {
  BookSlot: number;
  Operation: "SwapPages";
  PageIndex: number;
  SwapWithIndex: number;
} | {
  BookSlot: number;
  Operation: "Finalize";
  Title: ProtocolString;
  Author: ProtocolString;
  XUID: ProtocolString;
};
export type BossEventUpdateTypeEnum = "Add" | "PlayerAdded" | "Remove" | "PlayerRemoved" | "Update_Percent" | "Update_Name" | "Update_Properties" | "Update_Style" | "Query";
export type BossBarColorEnum = "PINK" | "BLUE" | "RED" | "GREEN" | "YELLOW" | "PURPLE" | "REBECCA_PURPLE" | "WHITE";
export type BossBarOverlayEnum = "PROGRESS" | "NOTCHED_6" | "NOTCHED_10" | "NOTCHED_12" | "NOTCHED_20";
export type BossEvent = {
  TargetActorID: ActorUniqueID;
  EventType: BossEventUpdateTypeEnum;
  Name: ProtocolString;
  FilteredName: ProtocolString;
  HealthPercent: number;
  Color: BossBarColorEnum;
  Overlay: BossBarOverlayEnum;
};
export type CameraAimAssistActorPriority = {
  CameraAimAssistActorPriorityList: CameraAimAssistActorPriorityPriorityData[];
};
export type CameraAimAssistPacketPayloadTargetModeEnum = "Angle" | "Distance";
export type CameraAimAssistPacketPayloadActionEnum = "Set" | "Clear";
export type CameraAimAssist = {
  PresetId: ProtocolString;
  ViewAngle: Vec2;
  Distance: number;
  TargetMode: CameraAimAssistPacketPayloadTargetModeEnum;
  Action: CameraAimAssistPacketPayloadActionEnum;
  ShowDebugRender: boolean;
};
export type CameraAimAssistPresetsPacketOperationEnum = "Set" | "AddToExisting";
export type CameraAimAssistPresets = {
  CameraAimAssistPresets: SharedTypesV12150CameraAimAssistCategoryDefinition[];
  CameraAimAssistCategories: SharedTypesV121120CameraAimAssistPresetDefinition[];
  Operation: CameraAimAssistPresetsPacketOperationEnum;
};
export type CameraInstruction = {
  CameraInstruction: CameraInstructionData;
};
export type Camera = {
  CameraID: ActorUniqueID;
  TargetPlayerID: ActorUniqueID;
};
export type CameraPresets = {
  CameraPresets: CameraPresetsData;
};
export type CameraShakeTypeEnum = "Positional" | "Rotational";
export type CameraShakeActionEnum = "Add" | "Stop";
export type CameraShake = {
  Intensity: number;
  Seconds: number;
  ShakeType: CameraShakeTypeEnum;
  ShakeAction: CameraShakeActionEnum;
};
export type CameraSpline = {
  CameraDataSplines: SharedTypesV1260CameraSplineDefinition[];
};
export type ChangeDimension = {
  DimensionID: DimensionType;
  Position: Vec3;
  Respawn: boolean;
  LoadingScreenId: number | undefined;
};
export type ChangeMobProperty = {
  ActorId: ActorUniqueID;
  PropertyName: ProtocolString;
  BoolComponentValue: boolean;
  StringComponentValue: ProtocolString;
  IntComponentValue: number;
  FloatComponentValue: number;
};
export type Chat = {
  SignedChat: ChatPacketPayloadSignedChat;
  RoomId: ProtocolString | undefined;
  Formatting: ChatPacketPayloadChatFormatting | undefined;
};
export type ChunkRadiusUpdated = {
  ChunkRadius: number;
};
export type ClientboundAttributeLayerSync = {
  Data: "UpdateAttributeLayersData";
  AttributeLayers: EASAttributeLayerData[];
} | {
  Data: "UpdateAttributeLayerSettingsData";
  AttributeLayerName: ProtocolString;
  AttributeLayerDimension: DimensionType;
  AttributesLayerSettings: EASAttributeLayerSettings;
} | {
  Data: "UpdateEnvironmentAttributesData";
  AttributeLayerName: ProtocolString;
  AttributeLayerDimension: DimensionType;
  Attributes: EASEnvironmentAttributeData[];
} | {
  Data: "RemoveEnvironmentAttributesData";
  AttributeLayerName: ProtocolString;
  AttributeLayerDimension: DimensionType;
  Attributes: ProtocolString[];
};
export type ClientboundCloseForm = {};
export type ClientboundControlSchemeSet = {
  ControlScheme: ControlSchemeSchemeEnum;
};
export type ClientboundDataDrivenUICloseScreen = {
  FormId: number | undefined;
};
export type ClientboundDataDrivenUIReload = {};
export type ClientboundDataDrivenUIShowScreen = {
  ScreenId: ProtocolString;
  FormId: number;
  DataInstanceId: number | undefined;
};
export type ClientboundDataStore = {
  Updates: ({
  UpdatesType: "DataStoreUpdate";
  VariableName: ProtocolString;
  Data: "Double";
  _anon: number;
  UpdateCount: number;
} | {
  UpdatesType: "DataStoreUpdate";
  VariableName: ProtocolString;
  Data: "Bool";
  _anon: boolean;
  UpdateCount: number;
} | {
  UpdatesType: "DataStoreUpdate";
  VariableName: ProtocolString;
  Data: "String";
  _anon: string;
  UpdateCount: number;
} | {
  UpdatesType: "DataStoreChange";
  VariableName: ProtocolString;
  UpdateCount: number;
  TheNewVariableValue: "Double";
  _anon: number;
} | {
  UpdatesType: "DataStoreChange";
  VariableName: ProtocolString;
  UpdateCount: number;
  TheNewVariableValue: "Bool";
  _anon: boolean;
} | {
  UpdatesType: "DataStoreChange";
  VariableName: ProtocolString;
  UpdateCount: number;
  TheNewVariableValue: "String";
  _anon: string;
} | {
  UpdatesType: "DataStoreRemoval";
  VariableName: ProtocolString;
})[];
};
export type ClientboundDebugRendererPacketPayloadPayloadTypeStringEnum = "Invalid" | "ClearDebugMarkers" | "AddDebugMarkerCube";
export type ClientboundDebugRenderer = {
  Type: ClientboundDebugRendererPacketPayloadPayloadTypeStringEnum;
  DebugMarkerData: ClientboundDebugRendererPacketPayloadDebugMarkerData | undefined;
};
export type ClientboundMapItemData = {
  MapID: ActorUniqueID;
  Dimension: number;
  IsLocked: boolean;
  MapOrigin: BlockPos;
  CreationMapIDs: ActorUniqueID[] | undefined;
  Scale: number | undefined;
  TrackedActorIDs: MapItemTrackedActorUniqueId[] | undefined;
  Decorations: MapDecoration[] | undefined;
  Width: number | undefined;
  Height: number | undefined;
  StartX: number | undefined;
  StartY: number | undefined;
  Pixels: number[] | undefined;
};
export type MatchmakingStateEnum = "Idle" | "Matchmaking" | "MatchFound" | "Canceled" | "PlayerLeftParty" | "PlayerLeftServer" | "ServerShutdown" | "TimedOut" | "RequeueAsParty";
export type ClientboundMatchmakingState = {
  State: MatchmakingStateEnum;
  DestinationName: ProtocolString;
  Options: MatchmakingStateOptions | undefined;
};
export type ClientboundMusicPlaybackFailure = {
  Failures: MusicPlaybackFailureEntry[];
};
export type ClientboundOnlineMusicPlaybackResponse = {
  RequestID: number;
  State: MusicPlaybackStateStringEnum;
  SharedMetadata: AudioSignedAudioContent;
  PlaybackContent: AudioSignedAudioContent;
};
export type AudioContentPlaybackTypeStringEnum = "Music" | "Sound" | "ConcurrentMusic";
export type ClientboundPlayAudioContent = {
  SharedMetadata: AudioSignedAudioContent;
  PlaybackContent: AudioSignedAudioContent;
  PlaybackType: AudioContentPlaybackTypeStringEnum;
  PlaySound: {
  Name: ProtocolString;
  Position: BlockPos;
  Volume: number;
  Pitch: number;
  LoopCount: number;
  BypassListenerRangeCheck: boolean;
  ServerSoundHandle: ServerSoundHandle | undefined;
  PlaybackPositionSeconds: number | undefined;
  StartDelaySeconds: number | undefined;
  AttachOptions: SoundAttachOptions | undefined;
};
};
export type ClientboundStonecutterSetRecipe = {
  PlayerId: ActorUniqueID;
  ContainerId: number;
  RecipeIndex: number;
};
export type ClientboundTextureShiftPacketPayloadActionEnum = "Invalid" | "Initialize" | "Start" | "SetEnabled" | "Sync";
export type ClientboundTextureShift = {
  ActionID: ClientboundTextureShiftPacketPayloadActionEnum;
  CollectionName: ProtocolString;
  FromStep: ProtocolString;
  ToStep: ProtocolString;
  AllSteps: ProtocolString[];
  CurrentLengthInTicks: bigint;
  TotalLengthInTicks: bigint;
  Enabled: boolean;
};
export type ClientboundUpdateSoundData = {
  ServerSoundHandle: ServerSoundHandle;
  Event: "Stop";
  Type: SoundDataEventTypeEnum;
} | {
  ServerSoundHandle: ServerSoundHandle;
  Event: "SetVolume";
  Type: SoundDataEventTypeEnum;
  Volume: number;
} | {
  ServerSoundHandle: ServerSoundHandle;
  Event: "SetPitch";
  Type: SoundDataEventTypeEnum;
  Pitch: number;
} | {
  ServerSoundHandle: ServerSoundHandle;
  Event: "Fade";
  Type: SoundDataEventTypeEnum;
  Duration: number;
  TargetVolume: number;
} | {
  ServerSoundHandle: ServerSoundHandle;
  Event: "SeekTo";
  Type: SoundDataEventTypeEnum;
  Seconds: number;
} | {
  ServerSoundHandle: ServerSoundHandle;
  Event: "Pause";
  Type: SoundDataEventTypeEnum;
} | {
  ServerSoundHandle: ServerSoundHandle;
  Event: "Resume";
  Type: SoundDataEventTypeEnum;
};
export type ClientCacheBlobStatus = {
  MissingIds: bigint[];
  FoundIds: bigint[];
};
export type ClientCacheMissResponse = {
  MissingBlobs: MissingBlobData[];
};
export type ClientCacheStatus = {
  IsCacheSupported: boolean;
};
export type ClientCameraAimAssistPacketActionEnum = "SetFromCameraPreset" | "Clear";
export type ClientCameraAimAssist = {
  CameraPresetId: ProtocolString;
  Action: ClientCameraAimAssistPacketActionEnum;
  AllowAimAssist: boolean;
};
export type ClientMovementPredictionSync = {
  ActorDataFlag: ActorDataFlagComponent;
  ActorBoundingBox: ActorDataBoundingBoxComponent;
  MovementAttributes: number[];
  ActorUniqueID: ActorUniqueID;
  ActorFlyingState: boolean;
};
export type ClientToServerHandshake = {};
export type CodeBuilder = {
  URL: ProtocolString;
  ShouldOpenCodeBuilder: boolean;
};
export type CodeBuilderStorageQueryOptionsOperationEnum = "None" | "Get" | "Set" | "Reset";
export type CodeBuilderStorageQueryOptionsCategoryEnum = "None" | "CodeStatus" | "Instantiation";
export type CodeBuilderExecutionStateCodeStatusEnum = "None" | "NotStarted" | "InProgress" | "Paused" | "Error" | "Succeeded";
export type CodeBuilderSource = {
  Operation: CodeBuilderStorageQueryOptionsOperationEnum;
  Category: CodeBuilderStorageQueryOptionsCategoryEnum;
  CodeStatus: CodeBuilderExecutionStateCodeStatusEnum;
};
export type CommandBlockUpdate = {
  Target: "EntityCommandTarget";
  TargetRuntimeID: ActorRuntimeID;
  Command: ProtocolString;
  LastOutput: ProtocolString;
  Name: ProtocolString;
  FilteredName: ProtocolString;
  TrackOutput: boolean;
  TickDelay: number;
  ExecuteOnFirstTick: boolean;
  LastOutputIsRawMessage: boolean;
} | {
  Target: "BlockCommandData";
  BlockPosition: BlockPos;
  CommandBlockMode: number;
  RedstoneMode: boolean;
  IsConditional: boolean;
  Command: ProtocolString;
  LastOutput: ProtocolString;
  Name: ProtocolString;
  FilteredName: ProtocolString;
  TrackOutput: boolean;
  TickDelay: number;
  ExecuteOnFirstTick: boolean;
  LastOutputIsRawMessage: boolean;
};
export type CommandOutput = {
  OriginData: CommandOriginData;
  Output: CommandOutputData;
};
export type CurrentCmdVersionStringEnum = "Initial" | "TpRotationClamping" | "NewBedrockCmdSystem" | "ExecuteUsesVec3" | "CloneFixes" | "UpdateAquatic" | "EntitySelectorUsesVec3" | "ContainersDontDropItemsAnymore" | "FiltersObeyDimensions" | "ExecuteAndBlockCommandAndSelfSelectorFixes" | "InstantEffectsUseTicks" | "DontRegisterBrokenFunctionCommands" | "ClearSpawnPointCommand" | "CloneAndTeleportRotationFixes" | "TeleportDimensionFixes" | "CloneUpdateBlockAndTimeFixes" | "CloneIntersectFix" | "FunctionExecuteOrderAndChestSlotFix" | "NonTickingAreasNoLongerConsideredLoaded" | "SpreadplayersHazardAndResolvePlayerByNameFix" | "NewExecuteCommandSyntaxExperimentAndChestLootTableFixAndTeleportFacingVerticalUnclampedAndLocateBiomeAndFeatureMerged" | "WaterloggingAddedToStructureCommand" | "SelectorDistanceFilteredAndRelativeRotationFix" | "NewSummonCommandAddedRotationOptionsAndBubbleColumnCloneFixAndExecuteInDimensionTeleportFixAndNewExecuteRotationFix" | "NewExecuteCommandReleaseEnchantCommandLevelFixAndHasItemDataFixAndCommandDeferral" | "ExecuteIfScoreFixes" | "ReplaceItemAndLootReplaceBlockCommandsDoNotPlaceItemsIntoCauldronsFix" | "ChangesToCommandOriginRotation" | "RemoveAuxValueParameterFromBlockCommands" | "VolumeSelectorFixes" | "EnableSummonRotation" | "SummonCommandDefaultRotation" | "PositionalDimensionFiltering" | "AgentSweepingBlockTest" | "CommandPositionFix" | "CommandSelectorHasItemFilterUsesDataAsDamageForSelectingDamageableItems" | "ExecuteDetectConditionSubcommandNotAllowNonLoadedBlocks" | "RemoveSuicideKeyword" | "CloneContainerBlockEntityRemovalFix" | "StopSoundMusicFix" | "SpreadPlayersStuckInGroundFixAndMaxHeightParameter" | "LocateStructureOutput" | "PostBlockFlattening" | "TestForBlockCommandDoesNotIgnoreBlockState" | "GameTestRunSetMultiTag" | "Latest" | "Count" | "Invalid";
export type CommandRequest = {
  Command: ProtocolString;
  Origin: CommandOriginData;
  IsInternal: boolean;
  Version: CurrentCmdVersionStringEnum;
};
export type CompletedUsingItem = {
  ItemId: number;
  ItemUseMethod: number;
};
export type ContainerClose = {
  ContainerId: number;
  ContainerType: number;
  ServerInitiatedClose: boolean;
};
export type ContainerOpen = {
  ContainerId: number;
  ContainerType: number;
  Position: BlockPos;
  TargetActorID: ActorUniqueID;
};
export type ContainerRegistryCleanup = {
  RemovedContainers: FullContainerName[];
};
export type ContainerSetData = {
  ContainerID: number;
  ID: number;
  Value: number;
};
export type RewindTypeEnum = "Player" | "Vehicle";
export type CorrectPlayerMovePrediction = {
  PredictionType: RewindTypeEnum;
  Pos: Vec3;
  PosDelta: Vec3;
  Rotation: Vec2;
  VehicleAngularVelocity: number | undefined;
  OnGround: boolean;
  Tick: PlayerInputTick;
};
export type CraftingData = {
  ShapedRecipes: ShapedRecipePayload[];
  ShapelessRecipes: ShapelessRecipePayload[];
  MultiRecipes: MultiRecipePayload[];
  UserDataShapelessRecipes: ShapelessRecipePayload[];
  ShapelessChemistryRecipes: ShapelessRecipePayload[];
  ShapedChemistryRecipes: ShapedRecipePayload[];
  SmithingTransformRecipes: SmithingTransformRecipePayload[];
  SmithingTrimRecipes: SmithingTrimRecipePayload[];
  PotionMixes: PotionMixDataEntry[];
  ContainerMixes: ContainerMixDataEntry[];
  MaterialReducers: MaterialReducerDataEntry[];
  ClearRecipes: boolean;
};
export type CreatePhoto = {
  RawID: bigint;
  PhotoName: ProtocolString;
  PhotoItemName: ProtocolString;
};
export type CreativeContent = {
  Groups: CreativeGroupInfoPayload[];
  Entries: CreativeItemEntryPayload[];
};
export type CurrentStructureFeature = {
  CurrentStructureFeature: ProtocolString;
};
export type DeathInfo = {
  DeathCauseAttackName: ProtocolString;
  DeathCauseMessageList: ProtocolString[];
};
export type DebugInfo = {
  ActorId: ActorUniqueID;
  Data: ProtocolString;
};
export type DimensionData = {
  Definitions: {
  key: ProtocolString;
  value: DimensionDefinitionGroupDimensionDefinition;
}[];
};
export type ConnectionDisconnectFailReasonEnum = "Unknown" | "CantConnectNoInternet" | "NoPermissions" | "UnrecoverableError" | "ThirdPartyBlocked" | "ThirdPartyNoInternet" | "ThirdPartyBadIP" | "ThirdPartyNoServerOrServerLocked" | "VersionMismatch" | "SkinIssue" | "InviteSessionNotFound" | "EduLevelSettingsMissing" | "LocalServerNotFound" | "LegacyDisconnect" | "INTERNAL_UserLeaveGameAttempted" | "PlatformLockedSkinsError" | "RealmsWorldUnassigned" | "RealmsServerCantConnect" | "RealmsServerHidden" | "RealmsServerDisabledBeta" | "RealmsServerDisabled" | "CrossPlatformDisabled" | "TESTONLY_CantConnect" | "SessionNotFound" | "ClientSettingsIncompatibleWithServer" | "ServerFull" | "InvalidPlatformSkin" | "EditionVersionMismatch" | "EditionMismatch" | "LevelNewerThanExeVersion" | "INTERNAL_NoFailOccurred" | "BannedSkin" | "Timeout" | "ServerNotFound" | "OutdatedServer" | "OutdatedClient" | "NoPremiumPlatform" | "MultiplayerDisabled" | "NoWiFi" | "WorldCorruption" | "NoReason" | "Disconnected" | "InvalidPlayer" | "LoggedInOtherLocation" | "ServerIdConflict" | "NotAllowed" | "NotAuthenticated" | "InvalidTenant" | "UnknownPacket" | "UnexpectedPacket" | "InvalidCommandRequestPacket" | "HostSuspended" | "LoginPacketNoRequest" | "LoginPacketNoCert" | "MissingClient" | "Kicked" | "KickedForExploit" | "KickedForIdle" | "ResourcePackProblem" | "IncompatiblePack" | "OutOfStorage" | "InvalidLevel" | "DisconnectPacket" | "BlockMismatch" | "InvalidHeights" | "InvalidWidths" | "ConnectionLost" | "ZombieConnection" | "Shutdown" | "ReasonNotSet" | "LoadingStateTimeout" | "ResourcePackLoadingFailed" | "SearchingForSessionLoadingScreenFailed" | "NetherNetProtocolVersion" | "SubsystemStatusError" | "EmptyAuthFromDiscovery" | "EmptyUrlFromDiscovery" | "ExpiredAuthFromDiscovery" | "UnknownSignalServiceSignInFailure" | "XBLJoinLobbyFailure" | "UnspecifiedClientInstanceDisconnection" | "NetherNetSessionNotFound" | "NetherNetCreatePeerConnection" | "NetherNetICE" | "NetherNetConnectRequest" | "NetherNetConnectResponse" | "NetherNetNegotiationTimeout" | "NetherNetInactivityTimeout" | "StaleConnectionBeingReplaced" | "RealmsSessionNotFound" | "BadPacket" | "NetherNetFailedToCreateOffer" | "NetherNetFailedToCreateAnswer" | "NetherNetFailedToSetLocalDescription" | "NetherNetFailedToSetRemoteDescription" | "NetherNetNegotiationTimeoutWaitingForResponse" | "NetherNetNegotiationTimeoutWaitingForAccept" | "NetherNetIncomingConnectionIgnored" | "NetherNetSignalingParsingFailure" | "NetherNetSignalingUnknownError" | "NetherNetSignalingUnicastDeliveryFailed" | "NetherNetSignalingBroadcastDeliveryFailed" | "NetherNetSignalingGenericDeliveryFailed" | "EditorMismatchEditorWorld" | "EditorMismatchVanillaWorld" | "WorldTransferNotPrimaryClient" | "INTERNAL_RequestServerShutdown" | "ClientGameSetupCancelled" | "ClientGameSetupFailed" | "NoVenue" | "NetherNetSignalingSigninFailed" | "SessionAccessDenied" | "ServiceSigninIssue" | "NetherNetNoSignalingChannel" | "NetherNetNotLoggedIn" | "NetherNetClientSignalingError" | "SubClientLoginDisabled" | "DeepLinkTryingToOpenDemoWorldWhileSignedIn" | "AsyncJoinTaskDenied" | "RealmsTimelineRequired" | "GuestWithoutHost" | "FailedToJoinExperience" | "NetherNetDataChannelClosed" | "DiscoveryEnvironmentMismatch" | "HostWithoutKeys" | "HostSignedOut" | "ScriptWatchdogException" | "ScriptMemoryLimitExceeded" | "StorageLowDuringGameplay" | "StorageFullDuringGameplay" | "LevelStorageCorruption" | "EditionMismatchVanillaToEdu" | "EditionMismatchEduToVanilla" | "EditorMismatchEditorToVanilla" | "EditorMismatchVanillaToEditor" | "DenyListed" | "NonceMissing" | "NonceNotFound" | "NonceExpired" | "NonceNotValid" | "HostDisconnected" | "EditorJoinIntentPolicyFailure" | "NetherNetIdentityNotAllowed" | "InvalidName" | "ExpiredToken" | "HostAcceptsNoTypeOfAuth" | "NotAuthenticatedFastFail" | "EditorNotAllowed" | "MissingStructureData" | "UnsupportedTransport" | "SubClientLoginNotBound" | "SessionRuntimeError" | "SessionInvalidResponse" | "SessionNetworkError" | "SessionServiceError" | "SessionServiceUnavailable" | "SessionThrottled" | "SessionRequestRejected" | "SessionUnknownError" | "BrokenData";
export type Disconnect = {
  Reason: ConnectionDisconnectFailReasonEnum;
  Messages: "DisconnectPacketMessages";
  Message: ProtocolString;
  FilteredMessage: ProtocolString;
} | {
  Reason: ConnectionDisconnectFailReasonEnum;
  Messages: "None";
};
export type EditorNetwork = {
  RouteToManager: boolean;
  RawVariantName: ProtocolString;
  RawVariantData: ProtocolString;
};
export type EducationSettings = {
  EducationLevelSettings: EducationLevelSettings;
};
export type EduUriResource = {
  EduSharedURIResource: EduSharedUriResource;
};
export type EmoteList = {
  RuntimeId: ActorRuntimeID;
  EmotePieceIds: MceUUID[];
};
export type Emote = {
  ActorRuntimeId: ActorRuntimeID;
  EmoteId: ProtocolString;
  EmoteLengthTicks: number;
  Xuid: ProtocolString;
  PlatformId: ProtocolString;
  Flags: number;
};
export type FeatureRegistry = {
  FeaturesDataList: FeatureRegistryFeatureBinaryJsonFormat[];
};
export type GameRulesChanged = {
  RuleData: GameRulesChangedPacketData;
};
export type GameTestRequest = {
  MaxTestsPerBatch: number;
  RepeatCount: number;
  Rotation: RotationEnum;
  StopOnFailure: boolean;
  TestPos: BlockPos;
  TestsPerRow: number;
  TestName: ProtocolString;
};
export type GameTestResults = {
  Succeeded: boolean;
  Error: ProtocolString;
  TestName: ProtocolString;
};
export type GraphicsOverrideParameterTypeEnum = "SkyZenithColor" | "SkyHorizonColor" | "HorizonBlendMin" | "HorizonBlendMax" | "HorizonBlendStart" | "HorizonBlendMieStart" | "RayleighStrength" | "SunMieStrength" | "MoonMieStrength" | "SunGlareShape" | "Chlorophyll" | "CDOM" | "SuspendedSediment" | "WavesDepth" | "WavesFrequency" | "WavesFrequencyScaling" | "WavesSpeed" | "WavesSpeedScaling" | "WavesShape" | "WavesOctaves" | "WavesMix" | "WavesPull" | "WavesDirectionIncrement" | "MidtonesContrast" | "HighlightsContrast" | "ShadowsContrast" | "HighlightsGain" | "HighlightsGamma" | "HighlightsOffset" | "HighlightsSaturation" | "MidtonesGain" | "MidtonesGamma" | "MidtonesOffset" | "MidtonesSaturation" | "ShadowsGain" | "ShadowsGamma" | "ShadowsOffset" | "ShadowsSaturation" | "HighlightsMin" | "ShadowsMax" | "Temperature" | "SunColor" | "SunIlluminance" | "MoonColor" | "MoonIlluminance" | "FlashColor" | "FlashIlluminance" | "AmbientColor" | "AmbientIlluminance" | "EmissiveDesaturation" | "SkyIntensity" | "OrbitalOffsetDegrees";
export type GraphicsOverrideParameter = {
  ParameterKeyframeValues: {
  key: number;
  value: Vec3;
}[];
  FloatValue: number | undefined;
  Vec3Value: Vec3 | undefined;
  BiomeIdentifier: ProtocolString;
  PlayerIdentifier: ProtocolString | undefined;
  IdentifierForParameter: GraphicsOverrideParameterTypeEnum;
  ResetParameter: boolean;
};
export type GuiDataPickItem = {
  ItemName: ProtocolString;
  ItemEffectName: ProtocolString;
  Slot: number;
};
export type HurtArmor = {
  Cause: number;
  Damage: number;
  ArmorSlots: bigint;
};
export type InteractPacketPayloadActionEnum = "Invalid" | "StopRiding" | "InteractUpdate" | "NpcOpen" | "OpenInventory";
export type Interact = {
  Action: InteractPacketPayloadActionEnum;
  TargetRuntimeID: ActorRuntimeID;
  Position: Vec3 | undefined;
};
export type InventoryContent = {
  ContainerId: number;
  Slots: CerealizerNetworkItemStackDescriptorSerializedData[];
  FullContainerName: FullContainerName;
  StorageItem: CerealizerNetworkItemStackDescriptorSerializedData;
};
export type InventorySlot = {
  ContainerId: number;
  Slot: number;
  FullContainerName: FullContainerName | undefined;
  StorageItem: CerealizerNetworkItemStackDescriptorSerializedData | undefined;
  Item: CerealizerNetworkItemStackDescriptorSerializedData;
};
export type InventoryTransaction = {
  LegacyRequestID: TypedClientNetIdStructItemStackLegacyRequestIdTagInt32T0;
  LegacySetItemSlots: LegacySetSlot[] | undefined;
  Transaction: "NormalTransactionData";
  Actions: InventoryTransactionData;
} | {
  LegacyRequestID: TypedClientNetIdStructItemStackLegacyRequestIdTagInt32T0;
  LegacySetItemSlots: LegacySetSlot[] | undefined;
  Transaction: "InventoryMismatchData";
  Actions: InventoryTransactionData;
} | {
  LegacyRequestID: TypedClientNetIdStructItemStackLegacyRequestIdTagInt32T0;
  LegacySetItemSlots: LegacySetSlot[] | undefined;
  Transaction: "ItemUseInventoryTransaction";
  Actions: InventoryTransactionData;
  ActionType: ItemUseInventoryTransactionActionTypeEnum;
  TriggerType: ItemUseInventoryTransactionTriggerTypeEnum;
  Position: BlockPos;
  Face: number;
  Slot: number;
  Hand: HandSlotEnum;
  Item: CerealizerNetworkItemStackDescriptorSerializedData;
  FromPosition: Vec3;
  ClickPosition: Vec3;
  TargetBlockId: number;
  ClientInteractPrediction: ItemUseInventoryTransactionPredictedResultEnum;
  ClientCooldownState: ItemUseInventoryTransactionClientCooldownStateEnum;
} | {
  LegacyRequestID: TypedClientNetIdStructItemStackLegacyRequestIdTagInt32T0;
  LegacySetItemSlots: LegacySetSlot[] | undefined;
  Transaction: "ItemUseOnActorInventoryTransaction";
  Actions: InventoryTransactionData;
  RuntimeId: ActorRuntimeID;
  ActionType: ItemUseOnActorInventoryTransactionActionTypeEnum;
  Slot: number;
  Hand: HandSlotEnum;
  Item: CerealizerNetworkItemStackDescriptorSerializedData;
  FromPosition: Vec3;
  HitPosition: Vec3;
} | {
  LegacyRequestID: TypedClientNetIdStructItemStackLegacyRequestIdTagInt32T0;
  LegacySetItemSlots: LegacySetSlot[] | undefined;
  Transaction: "ItemReleaseInventoryTransaction";
  Actions: InventoryTransactionData;
  ActionType: ItemReleaseInventoryTransactionActionTypeEnum;
  Slot: number;
  Item: CerealizerNetworkItemStackDescriptorSerializedData;
  FromPosition: Vec3;
  Hand: HandSlotEnum;
};
export type ItemRegistry = {
  ItemData: ItemData[];
};
export type ItemStackRequest = {
  Requests: ItemStackRequestPacketDataRequestData[];
};
export type ItemStackResponse = {
  Responses: ItemStackResponseInfo[];
};
export type JigsawStructureData = {
  JigsawStructureDataTag: NBT;
};
export type LabTablePacketPayloadTypeEnum = "StartCombine" | "StartReaction" | "Reset";
export type LabTableReactionTypeEnum = "None" | "IceBomb" | "Bleach" | "ElephantToothpaste" | "Fertilizer" | "HeatBlock" | "MagnesiumSalts" | "MiscFire" | "MiscExplosion" | "MiscLava" | "MiscMystical" | "MiscSmoke" | "MiscLargeSmoke";
export type LabTable = {
  Type: LabTablePacketPayloadTypeEnum;
  Position: BlockPos;
  Reaction: LabTableReactionTypeEnum;
};
export type LecternUpdate = {
  NewPageToShow: number;
  TotalPages: number;
  PositionOfLecternToUpdate: BlockPos;
};
export type LegacyTelemetryEventPacketPayloadTypeEnum = "Achievement" | "Interaction" | "PortalCreated" | "PortalUsed" | "MobKilled" | "CauldronUsed" | "PlayerDied" | "BossKilled" | "AgentCommand_OBSOLETE" | "AgentCreated" | "PatternRemoved_OBSOLETE" | "SlashCommand" | "FishBucketed_OBSOLETE" | "MobBorn" | "PetDied_OBSOLETE" | "POICauldronUsed" | "ComposterUsed" | "BellUsed" | "ActorDefinition" | "RaidUpdate" | "PlayerMovementAnomaly_OBSOLETE" | "PlayerMovementCorrected_OBSOLETE" | "HoneyHarvested" | "TargetBlockHit" | "PiglinBarter" | "PlayerWaxedOrUnwaxedCopper" | "CodeBuilderRuntimeAction" | "CodeBuilderScoreboard" | "StriderRiddenInLavaInOverworld" | "SneakCloseToSculkSensor" | "CarefulRestoration" | "ItemUsed";
export type LegacyTelemetryEvent = {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "Achievement";
  AchievementID: MinecraftEventingAchievementIdsEnum;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "Interaction";
  InteractedEntityID: bigint;
  InteractionType: MinecraftEventingInteractionTypeEnum;
  InteractionActorType: number;
  InteractionActorVariant: number;
  InteractionActorColor: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "PortalCreated";
  DimensionID: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "PortalUsed";
  SourceDimensionID: number;
  TargetDimensionID: number;
} | {
  TargetActorID: ActorUniqueID | bigint;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "MobKilled";
  InstigatorActorID: bigint;
  InstigatorSChildActorType: ActorTypeEnum;
  DamageSource: number;
  TradeTier: number;
  TraderName: ProtocolString;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "CauldronUsed";
  ContentsColor: number;
  ContentsType: number;
  FillLevel: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "PlayerDied";
  InstigatorActorID: number;
  InstigatorMobVariant: number;
  DamageSource: number;
  DiedInRaid: boolean;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "BossKilled";
  BossActorID: bigint;
  PartySize: number;
  BossType: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "SlashCommand";
  SuccessCount: number;
  ErrorCount: number;
  CommandName: ProtocolString;
  ErrorList: ProtocolString;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "MobBorn";
  BornBabyEntityType: number;
  BornBabyEntityVariant: number;
  BornBabyColor: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "POICauldronUsed";
  BlockInteractionType: MinecraftEventingPOIBlockInteractionTypeEnum;
  ItemId: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "ComposterUsed";
  BlockInteractionType: MinecraftEventingPOIBlockInteractionTypeEnum;
  ItemId: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "BellUsed";
  ItemId: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "ActorDefinition";
  EventName: ProtocolString;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "RaidUpdate";
  CurrentWave: number;
  TotalWaves: number;
  Success: boolean;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "TargetBlockHit";
  RedstoneLevel: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "PiglinBarter";
  ItemId: number;
  WasTargetingBarteringPlayer: boolean;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "PlayerWaxedOrUnwaxedCopper";
  PlayerWaxedOrUnwaxedCopperBlockID: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "CodeBuilderRuntimeAction";
  CodeBuilderRuntimeAction: ProtocolString;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "CodeBuilderScoreboard";
  ObjectiveName: ProtocolString;
  Score: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "ItemUsed";
  ItemId: number;
  ItemAux: number;
  UseMethod: number;
  Count: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "Empty";
};
export type LessonProgress = {
  LessonAction: number;
  Score: number;
  ActivityId: ProtocolString;
};
export type LevelChunk = {
  ChunkPosition: ChunkPos;
  DimensionId: DimensionType;
  SubChunksCount: number;
  ClientRequestSubChunkLimit: number | undefined;
  CacheEnabled: boolean;
  CacheMetadata: LevelChunkPacketPayloadSubChunkMetadata[];
  SerializedChunkData: ProtocolString;
  IsClientBiomeUpdate: boolean;
};
export type LevelEventGeneric = {
  EventId: number;
  CTD: NBT;
};
export type LevelEvent = {
  EventId: number;
  Position: Vec3;
  Data: number;
};
export type LevelSoundEvent = {
  SoundEvent: ProtocolString;
  Position: Vec3;
  Data: number;
  ActorIdentifier: ProtocolString;
  IsBaby: boolean;
  IsGlobal: boolean;
  ActorUniqueId: bigint;
  FireAtPosition: Vec3 | undefined;
};
export type LocatorBar = {
  Waypoints: LocatorBarWaypointPayload[];
};
export type Login = {
  ClientNetworkVersion: number;
  ConnectionRequest: ConnectionRequest;
};
export type MapCreateLockedCopy = {
  OriginalMapId: ActorUniqueID;
  NewMapId: ActorUniqueID;
};
export type MapInfoRequest = {
  MapUniqueID: ActorUniqueID;
  ClientPixelsList: MapInfoRequestPacketAnonClientPixelsProxy[];
};
export type MobArmorEquipment = {
  TargetRuntimeID: ActorRuntimeID;
  Head: CerealizerNetworkItemStackDescriptorSerializedData;
  Torso: CerealizerNetworkItemStackDescriptorSerializedData;
  Legs: CerealizerNetworkItemStackDescriptorSerializedData;
  Feet: CerealizerNetworkItemStackDescriptorSerializedData;
  Body: CerealizerNetworkItemStackDescriptorSerializedData;
};
export type MobEffectPacketPayloadEventEnum = "Invalid" | "Add" | "Update" | "Remove";
export type MobEffect = {
  TargetRuntimeID: ActorRuntimeID;
  EventID: MobEffectPacketPayloadEventEnum;
  EffectID: number;
  EffectAmplifier: number;
  ShowParticles: boolean;
  EffectDurationTicks: number;
  Tick: PlayerInputTick;
  Ambient: boolean;
};
export type MobEquipment = {
  TargetRuntimeID: ActorRuntimeID;
  Item: CerealizerNetworkItemStackDescriptorSerializedData;
  Slot: number;
  SelectedSlot: number;
  ContainerID: number;
};
export type ModalFormRequest = {
  FormID: number;
  FormUIJSON: ProtocolString;
};
export type ModalFormCancelReasonEnum = "UserClosed" | "UserBusy";
export type ModalFormResponse = {
  FormID: number;
  JSONResponse: ProtocolString | undefined;
  FormCancelReason: ModalFormCancelReasonEnum | undefined;
};
export type MotionPredictionHints = {
  MRuntimeId: ActorRuntimeID;
  MMotion: Vec3;
  MOnGround: boolean;
};
export type MoveActorAbsolute = {
  MoveData: MoveActorAbsoluteData;
};
export type MoveActorDelta = {
  MoveData: MoveActorDeltaData;
};
export type MovementEffectTypeEnum = "GLIDE_BOOST" | "DOLPHIN_BOOST" | "GEYSER_BOOST";
export type MovementEffect = {
  TargetRuntimeID: ActorRuntimeID;
  EffectID: MovementEffectTypeEnum;
  EffectDuration: number;
  Tick: PlayerInputTick;
};
export type PlayerPositionModeComponentPositionModeEnum = "Normal" | "Respawn" | "Teleport" | "OnlyHeadRot";
export type MovePlayer = {
  PlayerRuntimeID: ActorRuntimeID;
  Position: Vec3;
  Rotation: Vec2;
  YHeadRotation: number;
  PositionMode: PlayerPositionModeComponentPositionModeEnum;
  OnGround: boolean;
  RidingRuntimeID: ActorRuntimeID;
  TeleportData: MovePlayerTeleportData | undefined;
  Tick: PlayerInputTick;
};
export type MultiplayerSettingsPacketTypeEnum = "EnableMultiplayer" | "DisableMultiplayer" | "RefreshJoincode";
export type MultiplayerSettings = {
  PacketType: MultiplayerSettingsPacketTypeEnum;
};
export type NetworkChunkPublisherUpdate = {
  NewPositionForView: BlockPos;
  NewRadiusForView: number;
  ServerBuiltChunksList: ChunkPos[];
};
export type PacketCompressionAlgorithmEnum = "ZLib" | "Snappy" | "None";
export type SctpRecoveryProfileEnum = "Default" | "Fast" | "Balanced";
export type NetworkSettings = {
  CompressionThreshold: number;
  CompressionAlgorithm: PacketCompressionAlgorithmEnum;
  ClientThrottleEnabled: boolean;
  ClientThrottleThreshold: number;
  ClientThrottleScalar: number;
  SCTPRecoveryProfile: SctpRecoveryProfileEnum;
};
export type NetworkStackLatency = {
  CreationTime: bigint;
  IsFromServer: boolean;
};
export type NpcDialoguePacketPayloadNpcDialogueActionTypeEnum = "Open" | "Close";
export type NpcDialogue = {
  NpcIdRawId: bigint;
  NpcDialogueActionType: NpcDialoguePacketPayloadNpcDialogueActionTypeEnum;
  Dialogue: ProtocolString;
  SceneName: ProtocolString;
  NpcName: ProtocolString;
  ActionJSON: ProtocolString;
};
export type NpcRequestPacketPayloadRequestTypeEnum = "SetActions" | "ExecuteAction" | "ExecuteClosingCommands" | "SetName" | "SetSkin" | "SetInteractText" | "ExecuteOpeningCommands";
export type NpcRequest = {
  NPCRuntimeID: ActorRuntimeID;
  RequestType: NpcRequestPacketPayloadRequestTypeEnum;
  Actions: ProtocolString;
  ActionIndex: number;
  SceneName: ProtocolString;
};
export type OnScreenTextureAnimation = {
  EffectId: number;
};
export type OpenSign = {
  Pos: BlockPos;
  IsFrontSide: boolean;
};
export type PacketViolationTypeEnum = "PacketMalformed" | "Unknown";
export type PacketViolationSeverityEnum = "Warning" | "FinalWarning" | "TerminatingConnection" | "Unknown";
export type PacketViolationWarning = {
  ViolationType: PacketViolationTypeEnum;
  ViolationSeverity: PacketViolationSeverityEnum;
  ViolationPacketId: number;
  ViolationContext: ProtocolString;
};
export type PartyChanged = {
  PartyInfo: PlayerPartyInfo | undefined;
};
export type PartyDestinationCookieResponse = {
  Cookie: ProtocolString;
  Accepted: boolean;
};
export type PhotoTypeEnum = "Portfolio" | "PhotoItem" | "Book";
export type PhotoTransfer = {
  PhotoName: ProtocolString;
  PhotoData: ProtocolString;
  BookID: ProtocolString;
  Type: PhotoTypeEnum;
  SourceType: PhotoTypeEnum;
  OwnerID: bigint;
  NewPhotoName: ProtocolString;
};
export type PlayerAction = {
  PlayerRuntimeID: ActorRuntimeID;
  Action: PlayerActionTypeEnum;
  BlockPosition: BlockPos;
  ResultPos: BlockPos;
  Face: number;
};
export type PlayerArmorDamage = {
  ArmorSlotAndDamagePairs: ArmorSlotAndDamagePair[];
};
export type PlayerAuthInputPacketPayloadInputDataEnum = "Ascend" | "Descend" | "NorthJump" | "JumpDown" | "SprintDown" | "ChangeHeight" | "Jumping" | "AutoJumpingInWater" | "Sneaking" | "SneakDown" | "Up" | "Down" | "Left" | "Right" | "UpLeft" | "UpRight" | "WantUp" | "WantDown" | "WantDownSlow" | "WantUpSlow" | "Sprinting" | "AscendBlock" | "DescendBlock" | "SneakToggleDown" | "PersistSneak" | "StartSprinting" | "StopSprinting" | "StartSneaking" | "StopSneaking" | "StartSwimming" | "StopSwimming" | "StartJumping" | "StartGliding" | "StopGliding" | "PerformItemInteraction" | "PerformBlockActions" | "PerformItemStackRequest" | "HandledTeleport" | "Emoting" | "MissedSwing" | "StartCrawling" | "StopCrawling" | "StartFlying" | "StopFlying" | "ClientAckServerData" | "IsInClientPredictedVehicle" | "PaddlingLeft" | "PaddlingRight" | "BlockBreakingDelayEnabled" | "HorizontalCollision" | "VerticalCollision" | "DownLeft" | "DownRight" | "StartUsingItem" | "IsCameraRelativeMovementEnabled" | "IsRotControlledByMoveDirection" | "StartSpinAttack" | "StopSpinAttack" | "IsHotbarOnlyTouch" | "JumpReleasedRaw" | "JumpPressedRaw" | "JumpCurrentRaw" | "SneakReleasedRaw" | "SneakPressedRaw" | "SneakCurrentRaw" | "SwapOffhand";
export type InputModeEnum = "Undefined" | "Mouse" | "Touch" | "GamePad" | "MotionController" | "GamePadAndMouse" | "Count";
export type ClientPlayModeEnum = "Normal" | "Teaser" | "Screen" | "Viewer" | "Reality" | "Placement" | "LivingRoom" | "ExitLevel" | "ExitLevelLivingRoom" | "NumModes";
export type NewInteractionModelEnum = "Touch" | "Crosshair" | "Classic" | "Count";
export type PlayerAuthInput = {
  PlayerRotation: Vec2;
  Position: Vec3;
  MoveVector: Vec2;
  PlayerHeadRotation: number;
  InputData: PlayerAuthInputPacketPayloadInputDataEnum[];
  InputMode: InputModeEnum;
  PlayMode: ClientPlayModeEnum;
  NewInteractionModel: NewInteractionModelEnum;
  InteractRotation: Vec2;
  ClientTick: PlayerInputTick;
  PosDelta: Vec3;
  ItemUseTransaction: PackedItemUseLegacyInventoryTransaction | undefined;
  ItemStackRequest: ItemStackRequestCerealRequestData | undefined;
  PlayerBlockActions: PlayerBlockActionData[] | undefined;
  VehicleRotation: Vec2 | undefined;
  ClientPredictedVehicle: ActorUniqueID | undefined;
  AnalogMoveVector: Vec2;
  CameraOrientation: Vec3;
  RawMoveVector: Vec2;
};
export type PlayerEnchantOptions = {
  Options: ItemEnchantOption[];
};
export type PlayerFog = {
  FogStack: ProtocolString[];
};
export type PlayerHotbar = {
  SelectedSlot: number;
  ContainerID: number;
  ShouldSelectSlot: boolean;
};
export type PlayerList = {
  Entries: ({
  EntriesType: "RemoveEntry";
  Action: PlayerListPacketTypeEnum;
  UUID: MceUUID;
} | {
  EntriesType: "AddEntry";
  Action: PlayerListPacketTypeEnum;
  UUID: MceUUID;
  ActorUniqueID: ActorUniqueID;
  PlayerName: ProtocolString;
  XBLXUID: ProtocolString;
  PlayFabID: ProtocolString;
  PlatformOnlineID: ProtocolString;
  BuildPlatform: BuildPlatformEnum;
  SerializedSkin: SerializedSkinRef;
  IsTeacher: boolean;
  IsHost: boolean;
  IsSubClient: boolean;
  PlayerColor: MceColor;
})[];
};
export type PlayerLocation = {
  TargetActorID: ActorUniqueID;
  Location: "CoordinatesLocation";
  PacketType: PlayerLocationPacketPayloadTypeEnum;
  Position: Vec3;
} | {
  TargetActorID: ActorUniqueID;
  Location: "HiddenLocation";
  PacketType: PlayerLocationPacketPayloadTypeEnum;
};
export type PlayerSkin = {
  UUID: MceUUID;
  SerializedSkin: SerializedSkinRef;
  LocalizedNewSkinName: ProtocolString;
  LocalizedOldSkinName: ProtocolString;
};
export type PlayerStartItemCooldown = {
  ItemCategory: ProtocolString;
  DurationTicks: number;
};
export type PlayerToggleArmorVisibilityRequest = {
  HideArmor: boolean;
};
export type PlayerToggleCrafterSlotRequest = {
  PosX: number;
  PosY: number;
  PosZ: number;
  SlotIndex: number;
  IsDisabled: boolean;
};
export type PlayerUpdateEntityOverrides = {
  TargetID: ActorUniqueID;
  PropertyIndex: number;
  Update: "ClearOverride";
  Type: UpdateTypeStringEnum;
} | {
  TargetID: ActorUniqueID;
  PropertyIndex: number;
  Update: "RemoveOverride";
  Type: UpdateTypeStringEnum;
} | {
  TargetID: ActorUniqueID;
  PropertyIndex: number;
  Update: "IntOverride";
  Type: UpdateTypeStringEnum;
  Value: number;
} | {
  TargetID: ActorUniqueID;
  PropertyIndex: number;
  Update: "FloatOverride";
  Type: UpdateTypeStringEnum;
  Value: number;
};
export type PlayerVideoCapture = {
  StartVideoCapture: "StartVideoCapture";
  FrameRate: number;
  FilePrefix: ProtocolString;
  StopVideoCapture: "StartVideoCapture";
} | {
  StartVideoCapture: "StartVideoCapture";
  FrameRate: number;
  FilePrefix: ProtocolString;
  StopVideoCapture: "StopVideoCapture";
} | {
  StartVideoCapture: "StopVideoCapture";
  StopVideoCapture: "StartVideoCapture";
  FrameRate: number;
  FilePrefix: ProtocolString;
} | {
  StartVideoCapture: "StopVideoCapture";
  StopVideoCapture: "StopVideoCapture";
};
export type PlaySound = {
  Name: ProtocolString;
  Position: BlockPos;
  Volume: number;
  Pitch: number;
  LoopCount: number;
  BypassListenerRangeCheck: boolean;
  ServerSoundHandle: ServerSoundHandle | undefined;
  PlaybackPositionSeconds: number | undefined;
  StartDelaySeconds: number | undefined;
  AttachOptions: SoundAttachOptions | undefined;
};
export type PlayStatusEnum = "LoginSuccess" | "LoginFailed_ClientOld" | "LoginFailed_ServerOld" | "PlayerSpawn" | "LoginFailed_InvalidTenant" | "LoginFailed_EditionMismatchEduToVanilla" | "LoginFailed_EditionMismatchVanillaToEdu" | "LoginFailed_ServerFullSubClient" | "LoginFailed_EditorMismatchEditorToVanilla" | "LoginFailed_EditorMismatchVanillaToEditor";
export type PlayStatus = {
  Status: PlayStatusEnum;
};
export type PositionTrackingDBClientRequestPacketPayloadActionEnum = "Query";
export type PositionTrackingDBClientRequest = {
  Action: PositionTrackingDBClientRequestPacketPayloadActionEnum;
  Id: PositionTrackingId;
};
export type PositionTrackingDBServerBroadcastPacketPayloadActionEnum = "Update" | "Destroy" | "NotFound";
export type PositionTrackingDBServerBroadcast = {
  Action: PositionTrackingDBServerBroadcastPacketPayloadActionEnum;
  Id: PositionTrackingId;
  PositionTrackingData: NBT;
};
export type PrimitiveShapes = {
  ArrayOfPrimitiveShapesCanBeAMixOfNewUpdatedOrRemoved: PrimitiveShapeDataPayload[];
};
export type PurchaseReceipt = {
  PurchaseReceipts: ProtocolString[];
};
export type RecordStarted = {
  BlockPosition: BlockPos;
  ServerSoundHandle: ServerSoundHandle;
};
export type RefreshEntitlements = {};
export type RemoveActor = {
  TargetActorID: ActorUniqueID;
};
export type RemoveObjective = {
  ObjectiveName: ProtocolString;
};
export type RequestAbilityPacketPayloadTypeEnum = "Unset" | "Bool" | "Float";
export type RequestAbility = {
  Ability: number;
  ValueType: RequestAbilityPacketPayloadTypeEnum;
  Bool: boolean;
  Float: number;
};
export type RequestChunkRadius = {
  ChunkRadius: number;
  MaxChunkRadius: number;
};
export type RequestNetworkSettings = {
  ClientNetworkVersion: number;
};
export type RequestPermissions = {
  TargetPlayerIdSRawID: bigint;
  PlayerPermissionLevel: number;
  CustomPermissionFlags: number;
};
export type ResourcePackChunkData = {
  ResourceName: ProtocolString;
  ChunkID: number;
  ByteOffset: bigint;
  ChunkData: ProtocolString;
};
export type ResourcePackChunkRequest = {
  ResourceName: ProtocolString;
  Chunk: number;
};
export type ResourcePackClientResponse = {
  Response: "Cancel";
  ResponseType: ResourcePackResponseStringEnum;
} | {
  Response: "Downloading";
  ResponseType: ResourcePackResponseStringEnum;
  DownloadingPacks: ProtocolString[];
} | {
  Response: "DownloadingFinished";
  ResponseType: ResourcePackResponseStringEnum;
} | {
  Response: "ResourcePackStackFinished";
  ResponseType: ResourcePackResponseStringEnum;
};
export type ResourcePackDataInfo = {
  ResourceName: ProtocolString;
  ChunkSize: number;
  NumberOfChunks: number;
  FileSize: bigint;
  FileHash: ProtocolString;
  IsPremiumPack: boolean;
  PackType: number;
};
export type ResourcePacksInfo = {
  ResourcePackRequired: boolean;
  HasAddonPacks: boolean;
  HasScripts: boolean;
  ForceDisableVibrantVisuals: boolean;
  WorldTemplateIdAndVersion: PackIdVersion;
  ResourcePacks: PackInfoData[];
};
export type ResourcePacksReadyForValidation = {};
export type EditorEditorPackTypeEnum = "None" | "Core" | "Annotation";
export type ResourcePackStack = {
  TexturePackRequired: boolean;
  TexturePackList: PackInstanceId[];
  BaseGameVersion: ProtocolString;
  Experiments: Experiments;
  EditorPackTypes: EditorEditorPackTypeEnum;
};
export type PlayerRespawnStateEnum = "SearchingForSpawn" | "ReadyToSpawn" | "ClientReadyToSpawn";
export type Respawn = {
  Position: Vec3;
  State: PlayerRespawnStateEnum;
  PlayerRuntimeId: ActorRuntimeID;
};
export type ScriptMessage = {
  MessageId: ProtocolString;
  MessageValue: ProtocolString;
};
export type PartyDestinationCookieIntentStringEnum = "Notify" | "OptIn" | "OptOut";
export type SendPartyDestinationCookie = {
  Cookie: ProtocolString;
  Intent: PartyDestinationCookieIntentStringEnum;
  DestinationName: ProtocolString;
};
export type CursorItemDragStateEnum = "Start" | "Stop";
export type ServerboundCursorItemDrag = {
  State: CursorItemDragStateEnum;
};
export type DataDrivenScreenClosedReasonStringEnum = "ProgrammaticClose" | "ProgrammaticCloseAll" | "ClientCanceled" | "UserBusy" | "InvalidForm";
export type ServerboundDataDrivenScreenClosed = {
  FormId: number;
  CloseReason: DataDrivenScreenClosedReasonStringEnum;
};
export type ServerboundDataStore = {
  Update: BedrockDDUIDataStoreUpdate;
};
export type ServerboundDiagnostics = {
  AvgFps: number;
  AvgServerSimTickTimeMS: number;
  AvgClientSimTickTimeMS: number;
  AvgBeginFrameTimeMS: number;
  AvgInputTimeMS: number;
  AvgRenderTimeMS: number;
  AvgEndFrameTimeMS: number;
  AvgRemainderTimePercent: number;
  AvgUnaccountedTimePercent: number;
  MemoryCategoryValues: MemoryMemoryCategoryCounter[];
  EntityDiagnostics: ECSProfilingDiagnosticsEntityDiagnosticTimingInfo[];
  SystemDiagnostics: ECSProfilingDiagnosticsSystemDiagnosticTimingInfo[];
  SystemCategories: ECSProfilingDiagnosticsSystemCategory[] | undefined;
  WhiskerScopes: BedrockProfileWhiskerDiagnosticsScopeDataSummary[];
};
export type ServerboundLoadingScreenPacketTypeEnum = "Unknown" | "StartLoadingScreen" | "EndLoadingScreen";
export type ServerboundLoadingScreen = {
  LoadingScreenPacketType: ServerboundLoadingScreenPacketTypeEnum;
  LoadingScreenId: number | undefined;
};
export type ServerboundMatchmakingCancel = {};
export type ServerboundPackSettingChange = {
  PackId: MceUUID;
  PackSettingName: ProtocolString;
  PackSettingValue: "Float";
  _anon: number;
} | {
  PackId: MceUUID;
  PackSettingName: ProtocolString;
  PackSettingValue: "Bool";
  _anon: boolean;
} | {
  PackId: MceUUID;
  PackSettingName: ProtocolString;
  PackSettingValue: "String";
  _anon: string;
} | {
  PackId: MceUUID;
  PackSettingName: ProtocolString;
  PackSettingValue: "Variant";
  _anon: ProtocolString[];
};
export type ServerboundRegisterAudioContent = {
  Registrations: AudioContentRegistrationEntry[];
};
export type ServerboundRequestOnlineMusicPlayback = {
  RequestID: number;
  SoundEventName: ProtocolString;
};
export type ServerboundStonecutterSetRecipe = {
  ContainerId: number;
  RecipeIndex: number;
};
export type ServerPlayerPostMovePosition = {
  Pos: Vec3;
};
export type ServerPresenceInfo = {
  PresenceConfiguration: ServerConfigurationPresenceConfiguration | undefined;
};
export type ServerSettingsRequest = {};
export type ServerSettingsResponse = {
  FormID: number;
  FormUIJSON: ProtocolString;
};
export type ServerStats = {
  ServerTime: number;
  NetworkTime: number;
};
export type ServerStoreInfo = {
  ClientStoreEntryPointConfiguration: ServerConfigurationClientStoreEntryPointConfiguration | undefined;
};
export type ServerToClientHandshake = {
  HandshakeWebToken: ProtocolString;
};
export type SetActorData = {
  TargetRuntimeID: ActorRuntimeID;
  ActorData: SynchedActorDataCopyableDataList;
  SynchedProperties: PropertySyncData;
  Tick: PlayerInputTick;
};
export type SetActorLink = {
  Link: ActorLink;
};
export type SetActorMotion = {
  TargetRuntimeID: ActorRuntimeID;
  Motion: Vec3;
  Tick: PlayerInputTick;
};
export type SetCommandsEnabled = {
  CommandsEnabled: boolean;
};
export type SetDefaultGameType = {
  DefaultGameType: GameTypeEnum;
};
export type SetDifficulty = {
  Difficulty: number;
};
export type SetDisplayObjective = {
  DisplaySlotName: ProtocolString;
  ObjectiveName: ProtocolString;
  ObjectiveDisplayName: ProtocolString;
  CriteriaName: ProtocolString;
  SortOrder: number;
};
export type SetHealth = {
  Health: number;
};
export type HudElementEnum = "PaperDoll" | "Armor" | "ToolTips" | "TouchControls" | "Crosshair" | "HotBar" | "Health" | "ProgressBar" | "Hunger" | "AirBubbles" | "HorseHealth" | "StatusEffects" | "ItemText";
export type HudVisibilityEnum = "Hide" | "Reset";
export type SetHud = {
  HudElement: HudElementEnum[];
  HudVisible: HudVisibilityEnum;
};
export type SetLastHurtBy = {
  LastHurtBy: ActorTypeEnum;
};
export type SetLocalPlayerAsInitialized = {
  PlayerID: ActorRuntimeID;
};
export type SetPassengerOfBlock = {
  Passenger: ActorUniqueID;
  PassengerOfBlockData: PassengerOfBlockArguments | undefined;
};
export type SetPlayerFurnaceOptionsPacketPayloadFurnaceTypeEnum = "None" | "Furnace" | "BlastFurnace" | "Smoker";
export type SetPlayerFurnaceOptions = {
  FurnaceType: SetPlayerFurnaceOptionsPacketPayloadFurnaceTypeEnum;
  FurnaceOptions: FurnaceOptions;
};
export type SetPlayerGameType = {
  PlayerGameType: GameTypeEnum;
};
export type SetPlayerInventoryOptions = {
  InventoryOptions: InventoryOptions;
};
export type ScoreboardIdentityPacketTypeEnum = "Update" | "Remove";
export type SetScoreboardIdentity = {
  ScoreboardIdentityPacketType: ScoreboardIdentityPacketTypeEnum;
  ScoreboardIdentityInfo: ScoreboardIdentityPacketInfo[];
};
export type SetScore = {
  ScoreInfo: ({
  ScoreInfoType: "RemoveScore";
  Action: ScorePacketEntryActionStringEnum;
  ScoreboardId: ScoreboardId;
  ObjectiveName: ProtocolString | undefined;
} | {
  ScoreInfoType: "ChangePlayerScore";
  Action: ScorePacketEntryActionStringEnum;
  ScoreboardId: ScoreboardId;
  ObjectiveName: ProtocolString;
  ScoreValue: number;
  PlayerUniqueId: PlayerScoreboardId;
} | {
  ScoreInfoType: "ChangeEntityScore";
  Action: ScorePacketEntryActionStringEnum;
  ScoreboardId: ScoreboardId;
  ObjectiveName: ProtocolString;
  ScoreValue: number;
  ActorId: ActorUniqueID;
} | {
  ScoreInfoType: "ChangeFakePlayerScore";
  Action: ScorePacketEntryActionStringEnum;
  ScoreboardId: ScoreboardId;
  ObjectiveName: ProtocolString;
  ScoreValue: number;
  FakePlayerName: ProtocolString;
})[];
};
export type SpawnPositionTypeEnum = "PlayerRespawn" | "WorldSpawn";
export type SetSpawnPosition = {
  SpawnPositionType: SpawnPositionTypeEnum;
  BlockPosition: BlockPos;
  DimensionType: DimensionType;
  SpawnBlockPos: BlockPos;
};
export type SetTime = {
  Time: number;
};
export type SettingsCommand = {
  Command: ProtocolString;
  SuppressOutput: boolean;
};
export type SetTitlePacketPayloadTitleTypeEnum = "Clear" | "Reset" | "Title" | "Subtitle" | "Actionbar" | "Times" | "TitleTextObject" | "SubtitleTextObject" | "ActionbarTextObject";
export type SetTitle = {
  TitleType: SetTitlePacketPayloadTitleTypeEnum;
  TitleText: ProtocolString;
  FadeInTime: number;
  StayTime: number;
  FadeOutTime: number;
  Xuid: ProtocolString;
  PlatformOnlineId: ProtocolString;
  FilteredTitleMessage: ProtocolString;
};
export type ShowCredits = {
  PlayerRuntimeID: ActorRuntimeID;
  CreditsState: number;
};
export type ShowProfile = {
  PlayerXUID: ProtocolString;
};
export type ShowStoreOfferRedirectTypeEnum = "MarketplaceOffer" | "DressingRoomOffer" | "ThirdPartyServerPage";
export type ShowStoreOffer = {
  OfferId: MceUUID;
  RedirectType: ShowStoreOfferRedirectTypeEnum;
};
export type SimpleEventPacketPayloadSubtypeEnum = "UninitializedSubtype" | "EnableCommands" | "DisableCommands" | "UnlockWorldTemplateSettings";
export type SimpleEvent = {
  Type: SimpleEventPacketPayloadSubtypeEnum;
};
export type SimulationTypeEnum = "Game" | "Editor" | "Test" | "INVALID";
export type SimulationType = {
  SimType: SimulationTypeEnum;
};
export type SpawnExperienceOrb = {
  Position: Vec3;
  XPValue: number;
};
export type SpawnParticleEffect = {
  DimensionId: number;
  ActorId: ActorUniqueID;
  Position: Vec3;
  EffectName: ProtocolString;
  MolangVariables: ProtocolString | undefined;
};
export type StartGame = {
  EntityID: ActorUniqueID;
  RuntimeID: ActorRuntimeID;
  GameType: GameTypeEnum;
  Position: Vec3;
  Rotation: Vec2;
  Settings: LevelSettings;
  LevelID: ProtocolString;
  LevelName: ProtocolString;
  TemplateContentIdentity: ProtocolString;
  IsTrial: boolean;
  MovementSettings: SyncedPlayerMovementSettings;
  LevelCurrentTime: bigint;
  EnchantmentSeed: number;
  BlockProperties: ServerBlockProperty[];
  MultiplayerCorrelationId: ProtocolString;
  EnableItemStackNetManager: boolean;
  ServerVersion: ProtocolString;
  PlayerPropertyData: NBT;
  ServerBlockTypeRegistryChecksum: bigint;
  WorldTemplateID: MceUUID;
  ServerEnabledClientSideGeneration: boolean;
  BlockNetworkIdsAreHashes: boolean;
  NetworkPermissions: NetworkPermissions;
  ServerConfigurationJoinInfo: ServerConfigurationServerConfigurationJoinInfo | undefined;
  ServerTelemetryData: SocialEventsServerTelemetryData;
};
export type StopSound = {
  SoundName: ProtocolString;
  StopAllSounds: boolean;
  StopMusicLegacy: boolean;
};
export type StructureBlockUpdate = {
  BlockPosition: BlockPos;
  StructureData: StructureEditorData;
  Trigger: boolean;
  IsWaterlogged: boolean;
  KeepStructureVoid: boolean;
};
export type StructureTemplateRequestOperationEnum = "None" | "ExportFromSaveMode" | "ExportFromLoadMode" | "QuerySavedStructure";
export type StructureTemplateDataRequest = {
  StructureName: ProtocolString;
  StructurePosition: BlockPos;
  StructureSettings: StructureSettings;
  RequestedOperation: StructureTemplateRequestOperationEnum;
};
export type StructureTemplateResponseTypeEnum = "None" | "Export" | "Query";
export type StructureTemplateDataResponse = {
  StructureName: ProtocolString;
  StructureSNBT: NBT;
  ResponseType: StructureTemplateResponseTypeEnum;
};
export type SubChunk = {
  CacheEnabled: boolean;
  DimensionType: DimensionType;
  CenterPos: SubChunkPos;
  SubChunkData: SubChunkPacketPayloadSubChunkPacketData[];
};
export type SubChunkRequest = {
  DimensionType: DimensionType;
  SubChunkPositionOffsetList: SubChunkPacketPayloadSubChunkPosOffset[];
  CenterPos: SubChunkPos;
};
export type SubClientLogin = {
  SubClientConnectionRequest: ConnectionRequest;
};
export type SyncActorProperty = {
  PropertyData: NBT;
};
export type SyncWorldClocks = {
  Data: "SyncStateData";
  ClockData: SyncWorldClockStateData[];
} | {
  Data: "InitializeRegistryData";
  ClockData: WorldClockData[];
} | {
  Data: "AddTimeMarkerData";
  ClockId: bigint;
  TimeMarkers: TimeMarkerData[];
} | {
  Data: "RemoveTimeMarkerData";
  ClockId: bigint;
  TimeMarkerIds: bigint[];
};
export type TakeItemActor = {
  ItemRuntimeID: ActorRuntimeID;
  ActorRuntimeID: ActorRuntimeID;
};
export type Text = {
  Localize: boolean;
  Body: "MessageOnly";
  MessageType: TextPacketTypeEnum;
  Message: ProtocolString;
  SenderSXUID: ProtocolString;
  PlatformId: ProtocolString;
  FilteredMessage: ProtocolString | undefined;
} | {
  Localize: boolean;
  Body: "AuthorAndMessage";
  MessageType: TextPacketTypeEnum;
  PlayerName: ProtocolString;
  Message: ProtocolString;
  SenderSXUID: ProtocolString;
  PlatformId: ProtocolString;
  FilteredMessage: ProtocolString | undefined;
} | {
  Localize: boolean;
  Body: "MessageAndParams";
  MessageType: TextPacketTypeEnum;
  Message: ProtocolString;
  ParameterList: ProtocolString[];
  Queue: boolean;
  SenderSXUID: ProtocolString;
  PlatformId: ProtocolString;
  FilteredMessage: ProtocolString | undefined;
};
export type TickingAreasLoadStatus = {
  WaitingForPreload: boolean;
};
export type ToastRequest = {
  Title: ProtocolString;
  Content: ProtocolString;
};
export type Transfer = {
  ServerAddress: ProtocolString;
  ServerPort: number;
  ReloadWorld: boolean;
  GatheringsConfiguration: ServerConfigurationGatheringsConfigurationJoinInfo | undefined;
  ServerTransferSettings: TransferPlayerUIOptions | undefined;
};
export type TrimData = {
  TrimPatternList: TrimPattern[];
  TrimMaterialList: TrimMaterial[];
};
export type UnlockedRecipesPacketPayloadPacketTypeEnum = "Empty" | "InitiallyUnlockedRecipes" | "NewlyUnlockedRecipes" | "RemoveUnlockedRecipes" | "RemoveAllUnlockedRecipes";
export type UnlockedRecipes = {
  PacketType: UnlockedRecipesPacketPayloadPacketTypeEnum;
  UnlockedRecipesList: ProtocolString[];
};
export type UpdateAbilities = {
  Data: SerializedAbilitiesData;
};
export type UpdateAdventureSettings = {
  AdventureSettings: AdventureSettings;
};
export type UpdateAttributes = {
  TargetRuntimeID: ActorRuntimeID;
  AttributeList: AttributeData[];
  Tick: PlayerInputTick;
};
export type UpdateBlock = {
  BlockPosition: BlockPos;
  BlockRuntimeID: number;
  Flags: number;
  Layer: number;
};
export type UpdateBlockSynced = {
  BlockPosition: BlockPos;
  BlockRuntimeID: number;
  Flags: number;
  Layer: number;
  UniqueActorId: bigint;
  ActorSyncMessage: bigint;
};
export type UpdateClientInputLocks = {
  InputLockComponentData: number;
};
export type GraphicsModeEnum = "Simple" | "Fancy" | "Advanced" | "RayTraced";
export type UpdateClientOptions = {
  GraphicsModeChange: GraphicsModeEnum | undefined;
  FilterProfanityChange: boolean | undefined;
};
export type UpdateEquip = {
  ContainerId: number;
  Type: number;
  Size: number;
  EntityUniqueId: ActorUniqueID;
  Data: NBT;
};
export type UpdatePlayerGameType = {
  PlayerGameType: GameTypeEnum;
  TargetPlayer: ActorUniqueID;
  Tick: PlayerInputTick;
};
export type SoftEnumUpdateTypeEnum = "Add" | "Remove" | "Replace";
export type UpdateSoftEnum = {
  EnumName: ProtocolString;
  Values: ProtocolString[];
  UpdateType: SoftEnumUpdateTypeEnum;
};
export type UpdateSubChunkBlocks = {
  SubChunkBlockPosition: BlockPos;
  BlocksChanged: UpdateSubChunkBlocksChangedInfo;
};
export type UpdateTrade = {
  ContainerId: number;
  Type: number;
  Size: number;
  TraderTier: number;
  EntityUniqueId: ActorUniqueID;
  LastTradingPlayer: ActorUniqueID;
  DisplayName: ProtocolString;
  UseNewTradeScreen: boolean;
  UsingEconomyTrade: boolean;
  Data: NBT;
};
export type VirtualContainerCloseKindEnum = "Request" | "Closed" | "Confirmed";
export type VirtualContainerCloseCauseEnum = "Unknown" | "UserClosed" | "ServerRequested" | "UserBusy" | "ClientNotReady" | "InvalidContents" | "UiCreationFailed" | "UiCancelled";
export type VirtualContainerClose = {
  SessionId: bigint;
  Kind: VirtualContainerCloseKindEnum;
  Cause: VirtualContainerCloseCauseEnum;
};
export type VirtualContainerOpen = {
  ContainerId: number;
  SessionId: bigint;
  Title: ProtocolString;
  Slots: CerealizerNetworkItemStackDescriptorSerializedData[];
};
export type VoxelShapes = {
  Shapes: VoxelShapesSerializableVoxelShape[];
  NameMap: {
  key: ProtocolString;
  value: VoxelShapesRegistryHandle;
}[];
  CustomShapeCount: number;
};
export type McpePacket = {
  name: "Login" | "PlayStatus" | "ServerToClientHandshake" | "ClientToServerHandshake" | "Disconnect" | "ResourcePacksInfo" | "ResourcePackStack" | "ResourcePackClientResponse" | "Text" | "SetTime" | "StartGame" | "AddPlayer" | "AddActor" | "RemoveActor" | "AddItemActor" | "ServerPlayerPostMovePosition" | "TakeItemActor" | "MoveActorAbsolute" | "MovePlayer" | "UpdateBlock" | "AddPainting" | "LevelEvent" | "BlockEvent" | "ActorEvent" | "MobEffect" | "UpdateAttributes" | "InventoryTransaction" | "MobEquipment" | "MobArmorEquipment" | "Interact" | "BlockPickRequest" | "ActorPickRequest" | "PlayerAction" | "HurtArmor" | "SetActorData" | "SetActorMotion" | "SetActorLink" | "SetHealth" | "SetSpawnPosition" | "Animate" | "Respawn" | "ContainerOpen" | "ContainerClose" | "PlayerHotbar" | "InventoryContent" | "InventorySlot" | "ContainerSetData" | "CraftingData" | "GuiDataPickItem" | "BlockActorData" | "LevelChunk" | "SetCommandsEnabled" | "SetDifficulty" | "ChangeDimension" | "SetPlayerGameType" | "PlayerList" | "SimpleEvent" | "LegacyTelemetryEvent" | "SpawnExperienceOrb" | "ClientboundMapItemData" | "MapInfoRequest" | "RequestChunkRadius" | "ChunkRadiusUpdated" | "GameRulesChanged" | "Camera" | "BossEvent" | "ShowCredits" | "AvailableCommands" | "CommandRequest" | "CommandBlockUpdate" | "CommandOutput" | "UpdateTrade" | "UpdateEquip" | "ResourcePackDataInfo" | "ResourcePackChunkData" | "ResourcePackChunkRequest" | "Transfer" | "PlaySound" | "StopSound" | "SetTitle" | "AddBehaviorTree" | "StructureBlockUpdate" | "ShowStoreOffer" | "PurchaseReceipt" | "PlayerSkin" | "SubClientLogin" | "AutomationClientConnect" | "SetLastHurtBy" | "BookEdit" | "NpcRequest" | "PhotoTransfer" | "ModalFormRequest" | "ModalFormResponse" | "ServerSettingsRequest" | "ServerSettingsResponse" | "ShowProfile" | "SetDefaultGameType" | "RemoveObjective" | "SetDisplayObjective" | "SetScore" | "LabTable" | "UpdateBlockSynced" | "MoveActorDelta" | "SetScoreboardIdentity" | "SetLocalPlayerAsInitialized" | "UpdateSoftEnum" | "NetworkStackLatency" | "SpawnParticleEffect" | "AvailableActorIdentifiers" | "NetworkChunkPublisherUpdate" | "BiomeDefinitionList" | "LevelSoundEvent" | "LevelEventGeneric" | "LecternUpdate" | "ClientCacheStatus" | "OnScreenTextureAnimation" | "MapCreateLockedCopy" | "StructureTemplateDataRequest" | "StructureTemplateDataResponse" | "ClientCacheBlobStatus" | "ClientCacheMissResponse" | "EducationSettings" | "Emote" | "MultiplayerSettings" | "SettingsCommand" | "AnvilDamage" | "CompletedUsingItem" | "NetworkSettings" | "PlayerAuthInput" | "CreativeContent" | "PlayerEnchantOptions" | "ItemStackRequest" | "ItemStackResponse" | "PlayerArmorDamage" | "CodeBuilder" | "UpdatePlayerGameType" | "EmoteList" | "PositionTrackingDBServerBroadcast" | "PositionTrackingDBClientRequest" | "DebugInfo" | "PacketViolationWarning" | "MotionPredictionHints" | "AnimateEntity" | "CameraShake" | "PlayerFog" | "CorrectPlayerMovePrediction" | "ItemRegistry" | "ClientboundDebugRenderer" | "SyncActorProperty" | "SimulationType" | "NpcDialogue" | "EduUriResource" | "CreatePhoto" | "UpdateSubChunkBlocks" | "SubChunk" | "SubChunkRequest" | "PlayerStartItemCooldown" | "ScriptMessage" | "CodeBuilderSource" | "TickingAreasLoadStatus" | "DimensionData" | "AgentActionEvent" | "ChangeMobProperty" | "LessonProgress" | "RequestAbility" | "RequestPermissions" | "ToastRequest" | "UpdateAbilities" | "UpdateAdventureSettings" | "DeathInfo" | "EditorNetwork" | "FeatureRegistry" | "ServerStats" | "RequestNetworkSettings" | "GameTestRequest" | "GameTestResults" | "UpdateClientInputLocks" | "CameraPresets" | "UnlockedRecipes" | "CameraInstruction" | "TrimData" | "OpenSign" | "AgentAnimation" | "RefreshEntitlements" | "PlayerToggleCrafterSlotRequest" | "SetPlayerInventoryOptions" | "SetHud" | "AwardAchievement" | "ClientboundCloseForm" | "ServerboundLoadingScreen" | "JigsawStructureData" | "CurrentStructureFeature" | "ServerboundDiagnostics" | "CameraAimAssist" | "ContainerRegistryCleanup" | "MovementEffect" | "CameraAimAssistPresets" | "ClientCameraAimAssist" | "ClientMovementPredictionSync" | "UpdateClientOptions" | "PlayerVideoCapture" | "PlayerUpdateEntityOverrides" | "PlayerLocation" | "ClientboundControlSchemeSet" | "PrimitiveShapes" | "ServerboundPackSettingChange" | "ClientboundDataStore" | "GraphicsOverrideParameter" | "ServerboundDataStore" | "ClientboundDataDrivenUIShowScreen" | "ClientboundDataDrivenUICloseScreen" | "ClientboundDataDrivenUIReload" | "ClientboundTextureShift" | "VoxelShapes" | "CameraSpline" | "CameraAimAssistActorPriority" | "ResourcePacksReadyForValidation" | "LocatorBar" | "PartyChanged" | "ServerboundDataDrivenScreenClosed" | "SyncWorldClocks" | "ClientboundAttributeLayerSync" | "ServerStoreInfo" | "ServerPresenceInfo" | "ClientboundUpdateSoundData" | "SendPartyDestinationCookie" | "PartyDestinationCookieResponse" | "SetPlayerFurnaceOptions" | "RecordStarted" | "ClientboundMatchmakingState" | "ServerboundStonecutterSetRecipe" | "ClientboundStonecutterSetRecipe" | "ServerboundMatchmakingCancel" | "SetPassengerOfBlock" | "ServerboundCursorItemDrag" | "ClientboundPlayAudioContent" | "ServerboundRegisterAudioContent" | "Chat" | "ServerboundRequestOnlineMusicPlayback" | "ClientboundOnlineMusicPlaybackResponse" | "PlayerToggleArmorVisibilityRequest" | "ClientboundMusicPlaybackFailure" | "VirtualContainerOpen" | "VirtualContainerClose";
  params: ActorEvent | ActorPickRequest | AddActor | AddBehaviorTree | AddItemActor | AddPainting | AddPlayer | AgentActionEvent | AgentAnimation | AnimateEntity | Animate | AnvilDamage | AutomationClientConnect | AvailableActorIdentifiers | AvailableCommands | AwardAchievement | BiomeDefinitionList | BlockActorData | BlockEvent | BlockPickRequest | BookEdit | BossEvent | CameraAimAssistActorPriority | CameraAimAssist | CameraAimAssistPresets | CameraInstruction | Camera | CameraPresets | CameraShake | CameraSpline | ChangeDimension | ChangeMobProperty | Chat | ChunkRadiusUpdated | ClientboundAttributeLayerSync | ClientboundCloseForm | ClientboundControlSchemeSet | ClientboundDataDrivenUICloseScreen | ClientboundDataDrivenUIReload | ClientboundDataDrivenUIShowScreen | ClientboundDataStore | ClientboundDebugRenderer | ClientboundMapItemData | ClientboundMatchmakingState | ClientboundMusicPlaybackFailure | ClientboundOnlineMusicPlaybackResponse | ClientboundPlayAudioContent | ClientboundStonecutterSetRecipe | ClientboundTextureShift | ClientboundUpdateSoundData | ClientCacheBlobStatus | ClientCacheMissResponse | ClientCacheStatus | ClientCameraAimAssist | ClientMovementPredictionSync | ClientToServerHandshake | CodeBuilder | CodeBuilderSource | CommandBlockUpdate | CommandOutput | CommandRequest | CompletedUsingItem | ContainerClose | ContainerOpen | ContainerRegistryCleanup | ContainerSetData | CorrectPlayerMovePrediction | CraftingData | CreatePhoto | CreativeContent | CurrentStructureFeature | DeathInfo | DebugInfo | DimensionData | Disconnect | EditorNetwork | EducationSettings | EduUriResource | EmoteList | Emote | FeatureRegistry | GameRulesChanged | GameTestRequest | GameTestResults | GraphicsOverrideParameter | GuiDataPickItem | HurtArmor | Interact | InventoryContent | InventorySlot | InventoryTransaction | ItemRegistry | ItemStackRequest | ItemStackResponse | JigsawStructureData | LabTable | LecternUpdate | LegacyTelemetryEvent | LessonProgress | LevelChunk | LevelEventGeneric | LevelEvent | LevelSoundEvent | LocatorBar | Login | MapCreateLockedCopy | MapInfoRequest | MobArmorEquipment | MobEffect | MobEquipment | ModalFormRequest | ModalFormResponse | MotionPredictionHints | MoveActorAbsolute | MoveActorDelta | MovementEffect | MovePlayer | MultiplayerSettings | NetworkChunkPublisherUpdate | NetworkSettings | NetworkStackLatency | NpcDialogue | NpcRequest | OnScreenTextureAnimation | OpenSign | PacketViolationWarning | PartyChanged | PartyDestinationCookieResponse | PhotoTransfer | PlayerAction | PlayerArmorDamage | PlayerAuthInput | PlayerEnchantOptions | PlayerFog | PlayerHotbar | PlayerList | PlayerLocation | PlayerSkin | PlayerStartItemCooldown | PlayerToggleArmorVisibilityRequest | PlayerToggleCrafterSlotRequest | PlayerUpdateEntityOverrides | PlayerVideoCapture | PlaySound | PlayStatus | PositionTrackingDBClientRequest | PositionTrackingDBServerBroadcast | PrimitiveShapes | PurchaseReceipt | RecordStarted | RefreshEntitlements | RemoveActor | RemoveObjective | RequestAbility | RequestChunkRadius | RequestNetworkSettings | RequestPermissions | ResourcePackChunkData | ResourcePackChunkRequest | ResourcePackClientResponse | ResourcePackDataInfo | ResourcePacksInfo | ResourcePacksReadyForValidation | ResourcePackStack | Respawn | ScriptMessage | SendPartyDestinationCookie | ServerboundCursorItemDrag | ServerboundDataDrivenScreenClosed | ServerboundDataStore | ServerboundDiagnostics | ServerboundLoadingScreen | ServerboundMatchmakingCancel | ServerboundPackSettingChange | ServerboundRegisterAudioContent | ServerboundRequestOnlineMusicPlayback | ServerboundStonecutterSetRecipe | ServerPlayerPostMovePosition | ServerPresenceInfo | ServerSettingsRequest | ServerSettingsResponse | ServerStats | ServerStoreInfo | ServerToClientHandshake | SetActorData | SetActorLink | SetActorMotion | SetCommandsEnabled | SetDefaultGameType | SetDifficulty | SetDisplayObjective | SetHealth | SetHud | SetLastHurtBy | SetLocalPlayerAsInitialized | SetPassengerOfBlock | SetPlayerFurnaceOptions | SetPlayerGameType | SetPlayerInventoryOptions | SetScoreboardIdentity | SetScore | SetSpawnPosition | SetTime | SettingsCommand | SetTitle | ShowCredits | ShowProfile | ShowStoreOffer | SimpleEvent | SimulationType | SpawnExperienceOrb | SpawnParticleEffect | StartGame | StopSound | StructureBlockUpdate | StructureTemplateDataRequest | StructureTemplateDataResponse | SubChunk | SubChunkRequest | SubClientLogin | SyncActorProperty | SyncWorldClocks | TakeItemActor | Text | TickingAreasLoadStatus | ToastRequest | Transfer | TrimData | UnlockedRecipes | UpdateAbilities | UpdateAdventureSettings | UpdateAttributes | UpdateBlock | UpdateBlockSynced | UpdateClientInputLocks | UpdateClientOptions | UpdateEquip | UpdatePlayerGameType | UpdateSoftEnum | UpdateSubChunkBlocks | UpdateTrade | VirtualContainerClose | VirtualContainerOpen | VoxelShapes;
};

import type { PacketName } from "./packet_names"

export interface PacketLogin {
  ClientNetworkVersion: number;
  ConnectionRequest: ConnectionRequest;
}
export interface PacketPlayStatus {
  Status: PlayStatusEnum;
}
export interface PacketServerToClientHandshake {
  HandshakeWebToken: ProtocolString;
}
export interface PacketClientToServerHandshake {

}
export type PacketDisconnect = {
  Reason: ConnectionDisconnectFailReasonEnum;
  Messages: "DisconnectPacketMessages";
  Message: ProtocolString;
  FilteredMessage: ProtocolString;
} | {
  Reason: ConnectionDisconnectFailReasonEnum;
  Messages: "None";
};
export interface PacketResourcePacksInfo {
  ResourcePackRequired: boolean;
  HasAddonPacks: boolean;
  HasScripts: boolean;
  ForceDisableVibrantVisuals: boolean;
  WorldTemplateIdAndVersion: PackIdVersion;
  ResourcePacks: PackInfoData[];
}
export interface PacketResourcePackStack {
  TexturePackRequired: boolean;
  TexturePackList: PackInstanceId[];
  BaseGameVersion: ProtocolString;
  Experiments: Experiments;
  EditorPackTypes: EditorEditorPackTypeEnum;
}
export type PacketResourcePackClientResponse = {
  Response: "Cancel";
  ResponseType: ResourcePackResponseStringEnum;
} | {
  Response: "Downloading";
  ResponseType: ResourcePackResponseStringEnum;
  DownloadingPacks: ProtocolString[];
} | {
  Response: "DownloadingFinished";
  ResponseType: ResourcePackResponseStringEnum;
} | {
  Response: "ResourcePackStackFinished";
  ResponseType: ResourcePackResponseStringEnum;
};
export type PacketText = {
  Localize: boolean;
  Body: "MessageOnly";
  MessageType: TextPacketTypeEnum;
  Message: ProtocolString;
  SenderSXUID: ProtocolString;
  PlatformId: ProtocolString;
  FilteredMessage: ProtocolString | undefined;
} | {
  Localize: boolean;
  Body: "AuthorAndMessage";
  MessageType: TextPacketTypeEnum;
  PlayerName: ProtocolString;
  Message: ProtocolString;
  SenderSXUID: ProtocolString;
  PlatformId: ProtocolString;
  FilteredMessage: ProtocolString | undefined;
} | {
  Localize: boolean;
  Body: "MessageAndParams";
  MessageType: TextPacketTypeEnum;
  Message: ProtocolString;
  ParameterList: ProtocolString[];
  Queue: boolean;
  SenderSXUID: ProtocolString;
  PlatformId: ProtocolString;
  FilteredMessage: ProtocolString | undefined;
};
export interface PacketSetTime {
  Time: number;
}
export interface PacketStartGame {
  EntityID: ActorUniqueID;
  RuntimeID: ActorRuntimeID;
  GameType: GameTypeEnum;
  Position: Vec3;
  Rotation: Vec2;
  Settings: LevelSettings;
  LevelID: ProtocolString;
  LevelName: ProtocolString;
  TemplateContentIdentity: ProtocolString;
  IsTrial: boolean;
  MovementSettings: SyncedPlayerMovementSettings;
  LevelCurrentTime: bigint;
  EnchantmentSeed: number;
  BlockProperties: ServerBlockProperty[];
  MultiplayerCorrelationId: ProtocolString;
  EnableItemStackNetManager: boolean;
  ServerVersion: ProtocolString;
  PlayerPropertyData: NBT;
  ServerBlockTypeRegistryChecksum: bigint;
  WorldTemplateID: MceUUID;
  ServerEnabledClientSideGeneration: boolean;
  BlockNetworkIdsAreHashes: boolean;
  NetworkPermissions: NetworkPermissions;
  ServerConfigurationJoinInfo: ServerConfigurationServerConfigurationJoinInfo | undefined;
  ServerTelemetryData: SocialEventsServerTelemetryData;
}
export interface PacketAddPlayer {
  UUID: MceUUID;
  PlayerName: ProtocolString;
  TargetRuntimeID: ActorRuntimeID;
  PlatformChatId: ProtocolString;
  Position: Vec3;
  Velocity: Vec3;
  Rotation: Vec2;
  YHeadRotation: number;
  CarriedItem: CerealizerNetworkItemStackDescriptorSerializedData;
  PlayerGameType: GameTypeEnum;
  EntityData: SynchedActorDataCopyableDataList;
  SynchedProperties: PropertySyncData;
  AbilitiesData: SerializedAbilitiesData;
  ActorLinks: ActorLink[];
  PassengerBlockData: PassengerOfBlockArguments | undefined;
  DeviceId: ProtocolString;
  BuildPlatform: BuildPlatformEnum;
}
export interface PacketAddActor {
  TargetActorID: ActorUniqueID;
  TargetRuntimeID: ActorRuntimeID;
  ActorType: ProtocolString;
  Position: Vec3;
  Velocity: Vec3;
  Rotation: Vec2;
  YHeadRotation: number;
  YBodyRotation: number;
  AttributesList: SyncedAttribute[];
  ActorData: SynchedActorDataCopyableDataList;
  SynchedProperties: PropertySyncData;
  ActorLinks: ActorLink[];
  PassengerBlockData: PassengerOfBlockArguments | undefined;
}
export interface PacketRemoveActor {
  TargetActorID: ActorUniqueID;
}
export interface PacketAddItemActor {
  TargetActorID: ActorUniqueID;
  TargetRuntimeID: ActorRuntimeID;
  Item: CerealizerNetworkItemStackDescriptorSerializedData;
  Position: Vec3;
  Velocity: Vec3;
  EntityData: SynchedActorDataCopyableDataList;
  IsFromFishing: boolean;
}
export interface PacketServerPlayerPostMovePosition {
  Pos: Vec3;
}
export interface PacketTakeItemActor {
  ItemRuntimeID: ActorRuntimeID;
  ActorRuntimeID: ActorRuntimeID;
}
export interface PacketMoveActorAbsolute {
  MoveData: MoveActorAbsoluteData;
}
export interface PacketMovePlayer {
  PlayerRuntimeID: ActorRuntimeID;
  Position: Vec3;
  Rotation: Vec2;
  YHeadRotation: number;
  PositionMode: PlayerPositionModeComponentPositionModeEnum;
  OnGround: boolean;
  RidingRuntimeID: ActorRuntimeID;
  TeleportData: MovePlayerTeleportData | undefined;
  Tick: PlayerInputTick;
}
export interface PacketUpdateBlock {
  BlockPosition: BlockPos;
  BlockRuntimeID: number;
  Flags: number;
  Layer: number;
}
export interface PacketAddPainting {
  TargetActorID: ActorUniqueID;
  TargetRuntimeID: ActorRuntimeID;
  Position: Vec3;
  Direction: number;
  Motif: ProtocolString;
}
export interface PacketLevelEvent {
  EventId: number;
  Position: Vec3;
  Data: number;
}
export interface PacketBlockEvent {
  BlockPosition: BlockPos;
  EventType: number;
  EventValue: number;
}
export interface PacketActorEvent {
  TargetRuntimeID: ActorRuntimeID;
  EventID: ActorEventEnum;
  Data: number;
  FireAtPosition: Vec3 | undefined;
}
export interface PacketMobEffect {
  TargetRuntimeID: ActorRuntimeID;
  EventID: MobEffectPacketPayloadEventEnum;
  EffectID: number;
  EffectAmplifier: number;
  ShowParticles: boolean;
  EffectDurationTicks: number;
  Tick: PlayerInputTick;
  Ambient: boolean;
}
export interface PacketUpdateAttributes {
  TargetRuntimeID: ActorRuntimeID;
  AttributeList: AttributeData[];
  Tick: PlayerInputTick;
}
export type PacketInventoryTransaction = {
  LegacyRequestID: TypedClientNetIdStructItemStackLegacyRequestIdTagInt32T0;
  LegacySetItemSlots: LegacySetSlot[] | undefined;
  Transaction: "NormalTransactionData";
  Actions: InventoryTransactionData;
} | {
  LegacyRequestID: TypedClientNetIdStructItemStackLegacyRequestIdTagInt32T0;
  LegacySetItemSlots: LegacySetSlot[] | undefined;
  Transaction: "InventoryMismatchData";
  Actions: InventoryTransactionData;
} | {
  LegacyRequestID: TypedClientNetIdStructItemStackLegacyRequestIdTagInt32T0;
  LegacySetItemSlots: LegacySetSlot[] | undefined;
  Transaction: "ItemUseInventoryTransaction";
  Actions: InventoryTransactionData;
  ActionType: ItemUseInventoryTransactionActionTypeEnum;
  TriggerType: ItemUseInventoryTransactionTriggerTypeEnum;
  Position: BlockPos;
  Face: number;
  Slot: number;
  Hand: HandSlotEnum;
  Item: CerealizerNetworkItemStackDescriptorSerializedData;
  FromPosition: Vec3;
  ClickPosition: Vec3;
  TargetBlockId: number;
  ClientInteractPrediction: ItemUseInventoryTransactionPredictedResultEnum;
  ClientCooldownState: ItemUseInventoryTransactionClientCooldownStateEnum;
} | {
  LegacyRequestID: TypedClientNetIdStructItemStackLegacyRequestIdTagInt32T0;
  LegacySetItemSlots: LegacySetSlot[] | undefined;
  Transaction: "ItemUseOnActorInventoryTransaction";
  Actions: InventoryTransactionData;
  RuntimeId: ActorRuntimeID;
  ActionType: ItemUseOnActorInventoryTransactionActionTypeEnum;
  Slot: number;
  Hand: HandSlotEnum;
  Item: CerealizerNetworkItemStackDescriptorSerializedData;
  FromPosition: Vec3;
  HitPosition: Vec3;
} | {
  LegacyRequestID: TypedClientNetIdStructItemStackLegacyRequestIdTagInt32T0;
  LegacySetItemSlots: LegacySetSlot[] | undefined;
  Transaction: "ItemReleaseInventoryTransaction";
  Actions: InventoryTransactionData;
  ActionType: ItemReleaseInventoryTransactionActionTypeEnum;
  Slot: number;
  Item: CerealizerNetworkItemStackDescriptorSerializedData;
  FromPosition: Vec3;
  Hand: HandSlotEnum;
};
export interface PacketMobEquipment {
  TargetRuntimeID: ActorRuntimeID;
  Item: CerealizerNetworkItemStackDescriptorSerializedData;
  Slot: number;
  SelectedSlot: number;
  ContainerID: number;
}
export interface PacketMobArmorEquipment {
  TargetRuntimeID: ActorRuntimeID;
  Head: CerealizerNetworkItemStackDescriptorSerializedData;
  Torso: CerealizerNetworkItemStackDescriptorSerializedData;
  Legs: CerealizerNetworkItemStackDescriptorSerializedData;
  Feet: CerealizerNetworkItemStackDescriptorSerializedData;
  Body: CerealizerNetworkItemStackDescriptorSerializedData;
}
export interface PacketInteract {
  Action: InteractPacketPayloadActionEnum;
  TargetRuntimeID: ActorRuntimeID;
  Position: Vec3 | undefined;
}
export interface PacketBlockPickRequest {
  Position: BlockPos;
  WithData: boolean;
  MaxSlots: number;
}
export interface PacketActorPickRequest {
  ActorID: bigint;
  MaxSlots: number;
  WithData: boolean;
}
export interface PacketPlayerAction {
  PlayerRuntimeID: ActorRuntimeID;
  Action: PlayerActionTypeEnum;
  BlockPosition: BlockPos;
  ResultPos: BlockPos;
  Face: number;
}
export interface PacketHurtArmor {
  Cause: number;
  Damage: number;
  ArmorSlots: bigint;
}
export interface PacketSetActorData {
  TargetRuntimeID: ActorRuntimeID;
  ActorData: SynchedActorDataCopyableDataList;
  SynchedProperties: PropertySyncData;
  Tick: PlayerInputTick;
}
export interface PacketSetActorMotion {
  TargetRuntimeID: ActorRuntimeID;
  Motion: Vec3;
  Tick: PlayerInputTick;
}
export interface PacketSetActorLink {
  Link: ActorLink;
}
export interface PacketSetHealth {
  Health: number;
}
export interface PacketSetSpawnPosition {
  SpawnPositionType: SpawnPositionTypeEnum;
  BlockPosition: BlockPos;
  DimensionType: DimensionType;
  SpawnBlockPos: BlockPos;
}
export interface PacketAnimate {
  Action: AnimatePacketPayloadActionEnum;
  TargetActorRuntimeID: ActorRuntimeID;
  Data: number;
  SwingSource: ActorSwingSourceStringEnum | undefined;
  Hand: HandSlotEnum;
}
export interface PacketRespawn {
  Position: Vec3;
  State: PlayerRespawnStateEnum;
  PlayerRuntimeId: ActorRuntimeID;
}
export interface PacketContainerOpen {
  ContainerId: number;
  ContainerType: number;
  Position: BlockPos;
  TargetActorID: ActorUniqueID;
}
export interface PacketContainerClose {
  ContainerId: number;
  ContainerType: number;
  ServerInitiatedClose: boolean;
}
export interface PacketPlayerHotbar {
  SelectedSlot: number;
  ContainerID: number;
  ShouldSelectSlot: boolean;
}
export interface PacketInventoryContent {
  ContainerId: number;
  Slots: CerealizerNetworkItemStackDescriptorSerializedData[];
  FullContainerName: FullContainerName;
  StorageItem: CerealizerNetworkItemStackDescriptorSerializedData;
}
export interface PacketInventorySlot {
  ContainerId: number;
  Slot: number;
  FullContainerName: FullContainerName | undefined;
  StorageItem: CerealizerNetworkItemStackDescriptorSerializedData | undefined;
  Item: CerealizerNetworkItemStackDescriptorSerializedData;
}
export interface PacketContainerSetData {
  ContainerID: number;
  ID: number;
  Value: number;
}
export interface PacketCraftingData {
  ShapedRecipes: ShapedRecipePayload[];
  ShapelessRecipes: ShapelessRecipePayload[];
  MultiRecipes: MultiRecipePayload[];
  UserDataShapelessRecipes: ShapelessRecipePayload[];
  ShapelessChemistryRecipes: ShapelessRecipePayload[];
  ShapedChemistryRecipes: ShapedRecipePayload[];
  SmithingTransformRecipes: SmithingTransformRecipePayload[];
  SmithingTrimRecipes: SmithingTrimRecipePayload[];
  PotionMixes: PotionMixDataEntry[];
  ContainerMixes: ContainerMixDataEntry[];
  MaterialReducers: MaterialReducerDataEntry[];
  ClearRecipes: boolean;
}
export interface PacketGuiDataPickItem {
  ItemName: ProtocolString;
  ItemEffectName: ProtocolString;
  Slot: number;
}
export interface PacketBlockActorData {
  BlockPosition: BlockPos;
  ActorDataTags: NBT;
}
export interface PacketLevelChunk {
  ChunkPosition: ChunkPos;
  DimensionId: DimensionType;
  SubChunksCount: number;
  ClientRequestSubChunkLimit: number | undefined;
  CacheEnabled: boolean;
  CacheMetadata: LevelChunkPacketPayloadSubChunkMetadata[];
  SerializedChunkData: ProtocolString;
  IsClientBiomeUpdate: boolean;
}
export interface PacketSetCommandsEnabled {
  CommandsEnabled: boolean;
}
export interface PacketSetDifficulty {
  Difficulty: number;
}
export interface PacketChangeDimension {
  DimensionID: DimensionType;
  Position: Vec3;
  Respawn: boolean;
  LoadingScreenId: number | undefined;
}
export interface PacketSetPlayerGameType {
  PlayerGameType: GameTypeEnum;
}
export interface PacketPlayerList {
  Entries: ({
  EntriesType: "RemoveEntry";
  Action: PlayerListPacketTypeEnum;
  UUID: MceUUID;
} | {
  EntriesType: "AddEntry";
  Action: PlayerListPacketTypeEnum;
  UUID: MceUUID;
  ActorUniqueID: ActorUniqueID;
  PlayerName: ProtocolString;
  XBLXUID: ProtocolString;
  PlayFabID: ProtocolString;
  PlatformOnlineID: ProtocolString;
  BuildPlatform: BuildPlatformEnum;
  SerializedSkin: SerializedSkinRef;
  IsTeacher: boolean;
  IsHost: boolean;
  IsSubClient: boolean;
  PlayerColor: MceColor;
})[];
}
export interface PacketSimpleEvent {
  Type: SimpleEventPacketPayloadSubtypeEnum;
}
export type PacketLegacyTelemetryEvent = {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "Achievement";
  AchievementID: MinecraftEventingAchievementIdsEnum;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "Interaction";
  InteractedEntityID: bigint;
  InteractionType: MinecraftEventingInteractionTypeEnum;
  InteractionActorType: number;
  InteractionActorVariant: number;
  InteractionActorColor: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "PortalCreated";
  DimensionID: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "PortalUsed";
  SourceDimensionID: number;
  TargetDimensionID: number;
} | {
  TargetActorID: ActorUniqueID | bigint;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "MobKilled";
  InstigatorActorID: bigint;
  InstigatorSChildActorType: ActorTypeEnum;
  DamageSource: number;
  TradeTier: number;
  TraderName: ProtocolString;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "CauldronUsed";
  ContentsColor: number;
  ContentsType: number;
  FillLevel: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "PlayerDied";
  InstigatorActorID: number;
  InstigatorMobVariant: number;
  DamageSource: number;
  DiedInRaid: boolean;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "BossKilled";
  BossActorID: bigint;
  PartySize: number;
  BossType: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "SlashCommand";
  SuccessCount: number;
  ErrorCount: number;
  CommandName: ProtocolString;
  ErrorList: ProtocolString;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "MobBorn";
  BornBabyEntityType: number;
  BornBabyEntityVariant: number;
  BornBabyColor: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "POICauldronUsed";
  BlockInteractionType: MinecraftEventingPOIBlockInteractionTypeEnum;
  ItemId: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "ComposterUsed";
  BlockInteractionType: MinecraftEventingPOIBlockInteractionTypeEnum;
  ItemId: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "BellUsed";
  ItemId: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "ActorDefinition";
  EventName: ProtocolString;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "RaidUpdate";
  CurrentWave: number;
  TotalWaves: number;
  Success: boolean;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "TargetBlockHit";
  RedstoneLevel: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "PiglinBarter";
  ItemId: number;
  WasTargetingBarteringPlayer: boolean;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "PlayerWaxedOrUnwaxedCopper";
  PlayerWaxedOrUnwaxedCopperBlockID: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "CodeBuilderRuntimeAction";
  CodeBuilderRuntimeAction: ProtocolString;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "CodeBuilderScoreboard";
  ObjectiveName: ProtocolString;
  Score: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "ItemUsed";
  ItemId: number;
  ItemAux: number;
  UseMethod: number;
  Count: number;
} | {
  TargetActorID: ActorUniqueID;
  EventType: LegacyTelemetryEventPacketPayloadTypeEnum;
  UsePlayerID: boolean;
  EventData: "Empty";
};
export interface PacketSpawnExperienceOrb {
  Position: Vec3;
  XPValue: number;
}
export interface PacketClientboundMapItemData {
  MapID: ActorUniqueID;
  Dimension: number;
  IsLocked: boolean;
  MapOrigin: BlockPos;
  CreationMapIDs: ActorUniqueID[] | undefined;
  Scale: number | undefined;
  TrackedActorIDs: MapItemTrackedActorUniqueId[] | undefined;
  Decorations: MapDecoration[] | undefined;
  Width: number | undefined;
  Height: number | undefined;
  StartX: number | undefined;
  StartY: number | undefined;
  Pixels: number[] | undefined;
}
export interface PacketMapInfoRequest {
  MapUniqueID: ActorUniqueID;
  ClientPixelsList: MapInfoRequestPacketAnonClientPixelsProxy[];
}
export interface PacketRequestChunkRadius {
  ChunkRadius: number;
  MaxChunkRadius: number;
}
export interface PacketChunkRadiusUpdated {
  ChunkRadius: number;
}
export interface PacketGameRulesChanged {
  RuleData: GameRulesChangedPacketData;
}
export interface PacketCamera {
  CameraID: ActorUniqueID;
  TargetPlayerID: ActorUniqueID;
}
export interface PacketBossEvent {
  TargetActorID: ActorUniqueID;
  EventType: BossEventUpdateTypeEnum;
  Name: ProtocolString;
  FilteredName: ProtocolString;
  HealthPercent: number;
  Color: BossBarColorEnum;
  Overlay: BossBarOverlayEnum;
}
export interface PacketShowCredits {
  PlayerRuntimeID: ActorRuntimeID;
  CreditsState: number;
}
export interface PacketAvailableCommands {
  EnumValues: ProtocolString[];
  ChainedSubcommandValues: ProtocolString[];
  PostFixes: ProtocolString[];
  EnumData: AvailableCommandsPacketPayloadEnumData[];
  ChainedSubcommandData: AvailableCommandsPacketPayloadChainedSubcommandData[];
  Commands: AvailableCommandsPacketPayloadCommandData[];
  SoftEnums: AvailableCommandsPacketPayloadSoftEnumData[];
  Constraints: AvailableCommandsPacketPayloadConstrainedValueData[];
}
export interface PacketCommandRequest {
  Command: ProtocolString;
  Origin: CommandOriginData;
  IsInternal: boolean;
  Version: CurrentCmdVersionStringEnum;
}
export type PacketCommandBlockUpdate = {
  Target: "EntityCommandTarget";
  TargetRuntimeID: ActorRuntimeID;
  Command: ProtocolString;
  LastOutput: ProtocolString;
  Name: ProtocolString;
  FilteredName: ProtocolString;
  TrackOutput: boolean;
  TickDelay: number;
  ExecuteOnFirstTick: boolean;
  LastOutputIsRawMessage: boolean;
} | {
  Target: "BlockCommandData";
  BlockPosition: BlockPos;
  CommandBlockMode: number;
  RedstoneMode: boolean;
  IsConditional: boolean;
  Command: ProtocolString;
  LastOutput: ProtocolString;
  Name: ProtocolString;
  FilteredName: ProtocolString;
  TrackOutput: boolean;
  TickDelay: number;
  ExecuteOnFirstTick: boolean;
  LastOutputIsRawMessage: boolean;
};
export interface PacketCommandOutput {
  OriginData: CommandOriginData;
  Output: CommandOutputData;
}
export interface PacketUpdateTrade {
  ContainerId: number;
  Type: number;
  Size: number;
  TraderTier: number;
  EntityUniqueId: ActorUniqueID;
  LastTradingPlayer: ActorUniqueID;
  DisplayName: ProtocolString;
  UseNewTradeScreen: boolean;
  UsingEconomyTrade: boolean;
  Data: NBT;
}
export interface PacketUpdateEquip {
  ContainerId: number;
  Type: number;
  Size: number;
  EntityUniqueId: ActorUniqueID;
  Data: NBT;
}
export interface PacketResourcePackDataInfo {
  ResourceName: ProtocolString;
  ChunkSize: number;
  NumberOfChunks: number;
  FileSize: bigint;
  FileHash: ProtocolString;
  IsPremiumPack: boolean;
  PackType: number;
}
export interface PacketResourcePackChunkData {
  ResourceName: ProtocolString;
  ChunkID: number;
  ByteOffset: bigint;
  ChunkData: ProtocolString;
}
export interface PacketResourcePackChunkRequest {
  ResourceName: ProtocolString;
  Chunk: number;
}
export interface PacketTransfer {
  ServerAddress: ProtocolString;
  ServerPort: number;
  ReloadWorld: boolean;
  GatheringsConfiguration: ServerConfigurationGatheringsConfigurationJoinInfo | undefined;
  ServerTransferSettings: TransferPlayerUIOptions | undefined;
}
export interface PacketPlaySound {
  Name: ProtocolString;
  Position: BlockPos;
  Volume: number;
  Pitch: number;
  LoopCount: number;
  BypassListenerRangeCheck: boolean;
  ServerSoundHandle: ServerSoundHandle | undefined;
  PlaybackPositionSeconds: number | undefined;
  StartDelaySeconds: number | undefined;
  AttachOptions: SoundAttachOptions | undefined;
}
export interface PacketStopSound {
  SoundName: ProtocolString;
  StopAllSounds: boolean;
  StopMusicLegacy: boolean;
}
export interface PacketSetTitle {
  TitleType: SetTitlePacketPayloadTitleTypeEnum;
  TitleText: ProtocolString;
  FadeInTime: number;
  StayTime: number;
  FadeOutTime: number;
  Xuid: ProtocolString;
  PlatformOnlineId: ProtocolString;
  FilteredTitleMessage: ProtocolString;
}
export interface PacketAddBehaviorTree {
  BehaviorTreeStructureJSON: ProtocolString;
}
export interface PacketStructureBlockUpdate {
  BlockPosition: BlockPos;
  StructureData: StructureEditorData;
  Trigger: boolean;
  IsWaterlogged: boolean;
  KeepStructureVoid: boolean;
}
export interface PacketShowStoreOffer {
  OfferId: MceUUID;
  RedirectType: ShowStoreOfferRedirectTypeEnum;
}
export interface PacketPurchaseReceipt {
  PurchaseReceipts: ProtocolString[];
}
export interface PacketPlayerSkin {
  UUID: MceUUID;
  SerializedSkin: SerializedSkinRef;
  LocalizedNewSkinName: ProtocolString;
  LocalizedOldSkinName: ProtocolString;
}
export interface PacketSubClientLogin {
  SubClientConnectionRequest: ConnectionRequest;
}
export interface PacketAutomationClientConnect {
  WebSocketData: WebSocketPacketData;
}
export interface PacketSetLastHurtBy {
  LastHurtBy: ActorTypeEnum;
}
export type PacketBookEdit = {
  BookSlot: number;
  Operation: "ReplacePage";
  PageIndex: number;
  PageText: ProtocolString;
  PhotoName: ProtocolString;
} | {
  BookSlot: number;
  Operation: "AddPage";
  PageIndex: number;
  PageText: ProtocolString;
  PhotoName: ProtocolString;
} | {
  BookSlot: number;
  Operation: "DeletePage";
  PageIndex: number;
} | {
  BookSlot: number;
  Operation: "SwapPages";
  PageIndex: number;
  SwapWithIndex: number;
} | {
  BookSlot: number;
  Operation: "Finalize";
  Title: ProtocolString;
  Author: ProtocolString;
  XUID: ProtocolString;
};
export interface PacketNpcRequest {
  NPCRuntimeID: ActorRuntimeID;
  RequestType: NpcRequestPacketPayloadRequestTypeEnum;
  Actions: ProtocolString;
  ActionIndex: number;
  SceneName: ProtocolString;
}
export interface PacketPhotoTransfer {
  PhotoName: ProtocolString;
  PhotoData: ProtocolString;
  BookID: ProtocolString;
  Type: PhotoTypeEnum;
  SourceType: PhotoTypeEnum;
  OwnerID: bigint;
  NewPhotoName: ProtocolString;
}
export interface PacketModalFormRequest {
  FormID: number;
  FormUIJSON: ProtocolString;
}
export interface PacketModalFormResponse {
  FormID: number;
  JSONResponse: ProtocolString | undefined;
  FormCancelReason: ModalFormCancelReasonEnum | undefined;
}
export interface PacketServerSettingsRequest {

}
export interface PacketServerSettingsResponse {
  FormID: number;
  FormUIJSON: ProtocolString;
}
export interface PacketShowProfile {
  PlayerXUID: ProtocolString;
}
export interface PacketSetDefaultGameType {
  DefaultGameType: GameTypeEnum;
}
export interface PacketRemoveObjective {
  ObjectiveName: ProtocolString;
}
export interface PacketSetDisplayObjective {
  DisplaySlotName: ProtocolString;
  ObjectiveName: ProtocolString;
  ObjectiveDisplayName: ProtocolString;
  CriteriaName: ProtocolString;
  SortOrder: number;
}
export interface PacketSetScore {
  ScoreInfo: ({
  ScoreInfoType: "RemoveScore";
  Action: ScorePacketEntryActionStringEnum;
  ScoreboardId: ScoreboardId;
  ObjectiveName: ProtocolString | undefined;
} | {
  ScoreInfoType: "ChangePlayerScore";
  Action: ScorePacketEntryActionStringEnum;
  ScoreboardId: ScoreboardId;
  ObjectiveName: ProtocolString;
  ScoreValue: number;
  PlayerUniqueId: PlayerScoreboardId;
} | {
  ScoreInfoType: "ChangeEntityScore";
  Action: ScorePacketEntryActionStringEnum;
  ScoreboardId: ScoreboardId;
  ObjectiveName: ProtocolString;
  ScoreValue: number;
  ActorId: ActorUniqueID;
} | {
  ScoreInfoType: "ChangeFakePlayerScore";
  Action: ScorePacketEntryActionStringEnum;
  ScoreboardId: ScoreboardId;
  ObjectiveName: ProtocolString;
  ScoreValue: number;
  FakePlayerName: ProtocolString;
})[];
}
export interface PacketLabTable {
  Type: LabTablePacketPayloadTypeEnum;
  Position: BlockPos;
  Reaction: LabTableReactionTypeEnum;
}
export interface PacketUpdateBlockSynced {
  BlockPosition: BlockPos;
  BlockRuntimeID: number;
  Flags: number;
  Layer: number;
  UniqueActorId: bigint;
  ActorSyncMessage: bigint;
}
export interface PacketMoveActorDelta {
  MoveData: MoveActorDeltaData;
}
export interface PacketSetScoreboardIdentity {
  ScoreboardIdentityPacketType: ScoreboardIdentityPacketTypeEnum;
  ScoreboardIdentityInfo: ScoreboardIdentityPacketInfo[];
}
export interface PacketSetLocalPlayerAsInitialized {
  PlayerID: ActorRuntimeID;
}
export interface PacketUpdateSoftEnum {
  EnumName: ProtocolString;
  Values: ProtocolString[];
  UpdateType: SoftEnumUpdateTypeEnum;
}
export interface PacketNetworkStackLatency {
  CreationTime: bigint;
  IsFromServer: boolean;
}
export interface PacketSpawnParticleEffect {
  DimensionId: number;
  ActorId: ActorUniqueID;
  Position: Vec3;
  EffectName: ProtocolString;
  MolangVariables: ProtocolString | undefined;
}
export interface PacketAvailableActorIdentifiers {
  IdentifierList: NBT;
}
export interface PacketNetworkChunkPublisherUpdate {
  NewPositionForView: BlockPos;
  NewRadiusForView: number;
  ServerBuiltChunksList: ChunkPos[];
}
export interface PacketBiomeDefinitionList {
  MapOfBiomeNamesToData: {
  key: number;
  value: BiomeDefinitionData;
}[];
  StringList: BiomeStringList;
}
export interface PacketLevelSoundEvent {
  SoundEvent: ProtocolString;
  Position: Vec3;
  Data: number;
  ActorIdentifier: ProtocolString;
  IsBaby: boolean;
  IsGlobal: boolean;
  ActorUniqueId: bigint;
  FireAtPosition: Vec3 | undefined;
}
export interface PacketLevelEventGeneric {
  EventId: number;
  CTD: NBT;
}
export interface PacketLecternUpdate {
  NewPageToShow: number;
  TotalPages: number;
  PositionOfLecternToUpdate: BlockPos;
}
export interface PacketClientCacheStatus {
  IsCacheSupported: boolean;
}
export interface PacketOnScreenTextureAnimation {
  EffectId: number;
}
export interface PacketMapCreateLockedCopy {
  OriginalMapId: ActorUniqueID;
  NewMapId: ActorUniqueID;
}
export interface PacketStructureTemplateDataRequest {
  StructureName: ProtocolString;
  StructurePosition: BlockPos;
  StructureSettings: StructureSettings;
  RequestedOperation: StructureTemplateRequestOperationEnum;
}
export interface PacketStructureTemplateDataResponse {
  StructureName: ProtocolString;
  StructureSNBT: NBT;
  ResponseType: StructureTemplateResponseTypeEnum;
}
export interface PacketClientCacheBlobStatus {
  MissingIds: bigint[];
  FoundIds: bigint[];
}
export interface PacketClientCacheMissResponse {
  MissingBlobs: MissingBlobData[];
}
export interface PacketEducationSettings {
  EducationLevelSettings: EducationLevelSettings;
}
export interface PacketEmote {
  ActorRuntimeId: ActorRuntimeID;
  EmoteId: ProtocolString;
  EmoteLengthTicks: number;
  Xuid: ProtocolString;
  PlatformId: ProtocolString;
  Flags: number;
}
export interface PacketMultiplayerSettings {
  PacketType: MultiplayerSettingsPacketTypeEnum;
}
export interface PacketSettingsCommand {
  Command: ProtocolString;
  SuppressOutput: boolean;
}
export interface PacketAnvilDamage {
  BlockPosition: BlockPos;
}
export interface PacketCompletedUsingItem {
  ItemId: number;
  ItemUseMethod: number;
}
export interface PacketNetworkSettings {
  CompressionThreshold: number;
  CompressionAlgorithm: PacketCompressionAlgorithmEnum;
  ClientThrottleEnabled: boolean;
  ClientThrottleThreshold: number;
  ClientThrottleScalar: number;
  SCTPRecoveryProfile: SctpRecoveryProfileEnum;
}
export interface PacketPlayerAuthInput {
  PlayerRotation: Vec2;
  Position: Vec3;
  MoveVector: Vec2;
  PlayerHeadRotation: number;
  InputData: PlayerAuthInputPacketPayloadInputDataEnum[];
  InputMode: InputModeEnum;
  PlayMode: ClientPlayModeEnum;
  NewInteractionModel: NewInteractionModelEnum;
  InteractRotation: Vec2;
  ClientTick: PlayerInputTick;
  PosDelta: Vec3;
  ItemUseTransaction: PackedItemUseLegacyInventoryTransaction | undefined;
  ItemStackRequest: ItemStackRequestCerealRequestData | undefined;
  PlayerBlockActions: PlayerBlockActionData[] | undefined;
  VehicleRotation: Vec2 | undefined;
  ClientPredictedVehicle: ActorUniqueID | undefined;
  AnalogMoveVector: Vec2;
  CameraOrientation: Vec3;
  RawMoveVector: Vec2;
}
export interface PacketCreativeContent {
  Groups: CreativeGroupInfoPayload[];
  Entries: CreativeItemEntryPayload[];
}
export interface PacketPlayerEnchantOptions {
  Options: ItemEnchantOption[];
}
export interface PacketItemStackRequest {
  Requests: ItemStackRequestPacketDataRequestData[];
}
export interface PacketItemStackResponse {
  Responses: ItemStackResponseInfo[];
}
export interface PacketPlayerArmorDamage {
  ArmorSlotAndDamagePairs: ArmorSlotAndDamagePair[];
}
export interface PacketCodeBuilder {
  URL: ProtocolString;
  ShouldOpenCodeBuilder: boolean;
}
export interface PacketUpdatePlayerGameType {
  PlayerGameType: GameTypeEnum;
  TargetPlayer: ActorUniqueID;
  Tick: PlayerInputTick;
}
export interface PacketEmoteList {
  RuntimeId: ActorRuntimeID;
  EmotePieceIds: MceUUID[];
}
export interface PacketPositionTrackingDBServerBroadcast {
  Action: PositionTrackingDBServerBroadcastPacketPayloadActionEnum;
  Id: PositionTrackingId;
  PositionTrackingData: NBT;
}
export interface PacketPositionTrackingDBClientRequest {
  Action: PositionTrackingDBClientRequestPacketPayloadActionEnum;
  Id: PositionTrackingId;
}
export interface PacketDebugInfo {
  ActorId: ActorUniqueID;
  Data: ProtocolString;
}
export interface PacketPacketViolationWarning {
  ViolationType: PacketViolationTypeEnum;
  ViolationSeverity: PacketViolationSeverityEnum;
  ViolationPacketId: number;
  ViolationContext: ProtocolString;
}
export interface PacketMotionPredictionHints {
  MRuntimeId: ActorRuntimeID;
  MMotion: Vec3;
  MOnGround: boolean;
}
export interface PacketAnimateEntity {
  MAnimation: ProtocolString;
  MNextState: ProtocolString;
  MStopExpression: ProtocolString;
  MStopExpressionVersion: number;
  MController: ProtocolString;
  MBlendOutTime: number;
  MRuntimeIds: ActorRuntimeID[];
}
export interface PacketCameraShake {
  Intensity: number;
  Seconds: number;
  ShakeType: CameraShakeTypeEnum;
  ShakeAction: CameraShakeActionEnum;
}
export interface PacketPlayerFog {
  FogStack: ProtocolString[];
}
export interface PacketCorrectPlayerMovePrediction {
  PredictionType: RewindTypeEnum;
  Pos: Vec3;
  PosDelta: Vec3;
  Rotation: Vec2;
  VehicleAngularVelocity: number | undefined;
  OnGround: boolean;
  Tick: PlayerInputTick;
}
export interface PacketItemRegistry {
  ItemData: ItemData[];
}
export interface PacketClientboundDebugRenderer {
  Type: ClientboundDebugRendererPacketPayloadPayloadTypeStringEnum;
  DebugMarkerData: ClientboundDebugRendererPacketPayloadDebugMarkerData | undefined;
}
export interface PacketSyncActorProperty {
  PropertyData: NBT;
}
export interface PacketSimulationType {
  SimType: SimulationTypeEnum;
}
export interface PacketNpcDialogue {
  NpcIdRawId: bigint;
  NpcDialogueActionType: NpcDialoguePacketPayloadNpcDialogueActionTypeEnum;
  Dialogue: ProtocolString;
  SceneName: ProtocolString;
  NpcName: ProtocolString;
  ActionJSON: ProtocolString;
}
export interface PacketEduUriResource {
  EduSharedURIResource: EduSharedUriResource;
}
export interface PacketCreatePhoto {
  RawID: bigint;
  PhotoName: ProtocolString;
  PhotoItemName: ProtocolString;
}
export interface PacketUpdateSubChunkBlocks {
  SubChunkBlockPosition: BlockPos;
  BlocksChanged: UpdateSubChunkBlocksChangedInfo;
}
export interface PacketSubChunk {
  CacheEnabled: boolean;
  DimensionType: DimensionType;
  CenterPos: SubChunkPos;
  SubChunkData: SubChunkPacketPayloadSubChunkPacketData[];
}
export interface PacketSubChunkRequest {
  DimensionType: DimensionType;
  SubChunkPositionOffsetList: SubChunkPacketPayloadSubChunkPosOffset[];
  CenterPos: SubChunkPos;
}
export interface PacketPlayerStartItemCooldown {
  ItemCategory: ProtocolString;
  DurationTicks: number;
}
export interface PacketScriptMessage {
  MessageId: ProtocolString;
  MessageValue: ProtocolString;
}
export interface PacketCodeBuilderSource {
  Operation: CodeBuilderStorageQueryOptionsOperationEnum;
  Category: CodeBuilderStorageQueryOptionsCategoryEnum;
  CodeStatus: CodeBuilderExecutionStateCodeStatusEnum;
}
export interface PacketTickingAreasLoadStatus {
  WaitingForPreload: boolean;
}
export interface PacketDimensionData {
  Definitions: {
  key: ProtocolString;
  value: DimensionDefinitionGroupDimensionDefinition;
}[];
}
export interface PacketAgentActionEvent {
  RequestId: ProtocolString;
  Action: AgentActionTypeEnum;
  Response: ProtocolString;
}
export interface PacketChangeMobProperty {
  ActorId: ActorUniqueID;
  PropertyName: ProtocolString;
  BoolComponentValue: boolean;
  StringComponentValue: ProtocolString;
  IntComponentValue: number;
  FloatComponentValue: number;
}
export interface PacketLessonProgress {
  LessonAction: number;
  Score: number;
  ActivityId: ProtocolString;
}
export interface PacketRequestAbility {
  Ability: number;
  ValueType: RequestAbilityPacketPayloadTypeEnum;
  Bool: boolean;
  Float: number;
}
export interface PacketRequestPermissions {
  TargetPlayerIdSRawID: bigint;
  PlayerPermissionLevel: number;
  CustomPermissionFlags: number;
}
export interface PacketToastRequest {
  Title: ProtocolString;
  Content: ProtocolString;
}
export interface PacketUpdateAbilities {
  Data: SerializedAbilitiesData;
}
export interface PacketUpdateAdventureSettings {
  AdventureSettings: AdventureSettings;
}
export interface PacketDeathInfo {
  DeathCauseAttackName: ProtocolString;
  DeathCauseMessageList: ProtocolString[];
}
export interface PacketEditorNetwork {
  RouteToManager: boolean;
  RawVariantName: ProtocolString;
  RawVariantData: ProtocolString;
}
export interface PacketFeatureRegistry {
  FeaturesDataList: FeatureRegistryFeatureBinaryJsonFormat[];
}
export interface PacketServerStats {
  ServerTime: number;
  NetworkTime: number;
}
export interface PacketRequestNetworkSettings {
  ClientNetworkVersion: number;
}
export interface PacketGameTestRequest {
  MaxTestsPerBatch: number;
  RepeatCount: number;
  Rotation: RotationEnum;
  StopOnFailure: boolean;
  TestPos: BlockPos;
  TestsPerRow: number;
  TestName: ProtocolString;
}
export interface PacketGameTestResults {
  Succeeded: boolean;
  Error: ProtocolString;
  TestName: ProtocolString;
}
export interface PacketUpdateClientInputLocks {
  InputLockComponentData: number;
}
export interface PacketCameraPresets {
  CameraPresets: CameraPresetsData;
}
export interface PacketUnlockedRecipes {
  PacketType: UnlockedRecipesPacketPayloadPacketTypeEnum;
  UnlockedRecipesList: ProtocolString[];
}
export interface PacketCameraInstruction {
  CameraInstruction: CameraInstructionData;
}
export interface PacketTrimData {
  TrimPatternList: TrimPattern[];
  TrimMaterialList: TrimMaterial[];
}
export interface PacketOpenSign {
  Pos: BlockPos;
  IsFrontSide: boolean;
}
export interface PacketAgentAnimation {
  AgentAnimation: AgentAnimationEnum;
  RuntimeId: ActorRuntimeID;
}
export interface PacketRefreshEntitlements {

}
export interface PacketPlayerToggleCrafterSlotRequest {
  PosX: number;
  PosY: number;
  PosZ: number;
  SlotIndex: number;
  IsDisabled: boolean;
}
export interface PacketSetPlayerInventoryOptions {
  InventoryOptions: InventoryOptions;
}
export interface PacketSetHud {
  HudElement: HudElementEnum[];
  HudVisible: HudVisibilityEnum;
}
export interface PacketAwardAchievement {
  AchievementID: number;
}
export interface PacketClientboundCloseForm {

}
export interface PacketServerboundLoadingScreen {
  LoadingScreenPacketType: ServerboundLoadingScreenPacketTypeEnum;
  LoadingScreenId: number | undefined;
}
export interface PacketJigsawStructureData {
  JigsawStructureDataTag: NBT;
}
export interface PacketCurrentStructureFeature {
  CurrentStructureFeature: ProtocolString;
}
export interface PacketServerboundDiagnostics {
  AvgFps: number;
  AvgServerSimTickTimeMS: number;
  AvgClientSimTickTimeMS: number;
  AvgBeginFrameTimeMS: number;
  AvgInputTimeMS: number;
  AvgRenderTimeMS: number;
  AvgEndFrameTimeMS: number;
  AvgRemainderTimePercent: number;
  AvgUnaccountedTimePercent: number;
  MemoryCategoryValues: MemoryMemoryCategoryCounter[];
  EntityDiagnostics: ECSProfilingDiagnosticsEntityDiagnosticTimingInfo[];
  SystemDiagnostics: ECSProfilingDiagnosticsSystemDiagnosticTimingInfo[];
  SystemCategories: ECSProfilingDiagnosticsSystemCategory[] | undefined;
  WhiskerScopes: BedrockProfileWhiskerDiagnosticsScopeDataSummary[];
}
export interface PacketCameraAimAssist {
  PresetId: ProtocolString;
  ViewAngle: Vec2;
  Distance: number;
  TargetMode: CameraAimAssistPacketPayloadTargetModeEnum;
  Action: CameraAimAssistPacketPayloadActionEnum;
  ShowDebugRender: boolean;
}
export interface PacketContainerRegistryCleanup {
  RemovedContainers: FullContainerName[];
}
export interface PacketMovementEffect {
  TargetRuntimeID: ActorRuntimeID;
  EffectID: MovementEffectTypeEnum;
  EffectDuration: number;
  Tick: PlayerInputTick;
}
export interface PacketCameraAimAssistPresets {
  CameraAimAssistPresets: SharedTypesV12150CameraAimAssistCategoryDefinition[];
  CameraAimAssistCategories: SharedTypesV121120CameraAimAssistPresetDefinition[];
  Operation: CameraAimAssistPresetsPacketOperationEnum;
}
export interface PacketClientCameraAimAssist {
  CameraPresetId: ProtocolString;
  Action: ClientCameraAimAssistPacketActionEnum;
  AllowAimAssist: boolean;
}
export interface PacketClientMovementPredictionSync {
  ActorDataFlag: ActorDataFlagComponent;
  ActorBoundingBox: ActorDataBoundingBoxComponent;
  MovementAttributes: number[];
  ActorUniqueID: ActorUniqueID;
  ActorFlyingState: boolean;
}
export interface PacketUpdateClientOptions {
  GraphicsModeChange: GraphicsModeEnum | undefined;
  FilterProfanityChange: boolean | undefined;
}
export type PacketPlayerVideoCapture = {
  StartVideoCapture: "StartVideoCapture";
  FrameRate: number;
  FilePrefix: ProtocolString;
  StopVideoCapture: "StartVideoCapture";
} | {
  StartVideoCapture: "StartVideoCapture";
  FrameRate: number;
  FilePrefix: ProtocolString;
  StopVideoCapture: "StopVideoCapture";
} | {
  StartVideoCapture: "StopVideoCapture";
  StopVideoCapture: "StartVideoCapture";
  FrameRate: number;
  FilePrefix: ProtocolString;
} | {
  StartVideoCapture: "StopVideoCapture";
  StopVideoCapture: "StopVideoCapture";
};
export type PacketPlayerUpdateEntityOverrides = {
  TargetID: ActorUniqueID;
  PropertyIndex: number;
  Update: "ClearOverride";
  Type: UpdateTypeStringEnum;
} | {
  TargetID: ActorUniqueID;
  PropertyIndex: number;
  Update: "RemoveOverride";
  Type: UpdateTypeStringEnum;
} | {
  TargetID: ActorUniqueID;
  PropertyIndex: number;
  Update: "IntOverride";
  Type: UpdateTypeStringEnum;
  Value: number;
} | {
  TargetID: ActorUniqueID;
  PropertyIndex: number;
  Update: "FloatOverride";
  Type: UpdateTypeStringEnum;
  Value: number;
};
export type PacketPlayerLocation = {
  TargetActorID: ActorUniqueID;
  Location: "CoordinatesLocation";
  PacketType: PlayerLocationPacketPayloadTypeEnum;
  Position: Vec3;
} | {
  TargetActorID: ActorUniqueID;
  Location: "HiddenLocation";
  PacketType: PlayerLocationPacketPayloadTypeEnum;
};
export interface PacketClientboundControlSchemeSet {
  ControlScheme: ControlSchemeSchemeEnum;
}
export interface PacketPrimitiveShapes {
  ArrayOfPrimitiveShapesCanBeAMixOfNewUpdatedOrRemoved: PrimitiveShapeDataPayload[];
}
export type PacketServerboundPackSettingChange = {
  PackId: MceUUID;
  PackSettingName: ProtocolString;
  PackSettingValue: "Float";
  _anon: number;
} | {
  PackId: MceUUID;
  PackSettingName: ProtocolString;
  PackSettingValue: "Bool";
  _anon: boolean;
} | {
  PackId: MceUUID;
  PackSettingName: ProtocolString;
  PackSettingValue: "String";
  _anon: string;
} | {
  PackId: MceUUID;
  PackSettingName: ProtocolString;
  PackSettingValue: "Variant";
  _anon: ProtocolString[];
};
export interface PacketClientboundDataStore {
  Updates: ({
  UpdatesType: "DataStoreUpdate";
  VariableName: ProtocolString;
  Data: "Double";
  _anon: number;
  UpdateCount: number;
} | {
  UpdatesType: "DataStoreUpdate";
  VariableName: ProtocolString;
  Data: "Bool";
  _anon: boolean;
  UpdateCount: number;
} | {
  UpdatesType: "DataStoreUpdate";
  VariableName: ProtocolString;
  Data: "String";
  _anon: string;
  UpdateCount: number;
} | {
  UpdatesType: "DataStoreChange";
  VariableName: ProtocolString;
  UpdateCount: number;
  TheNewVariableValue: "Double";
  _anon: number;
} | {
  UpdatesType: "DataStoreChange";
  VariableName: ProtocolString;
  UpdateCount: number;
  TheNewVariableValue: "Bool";
  _anon: boolean;
} | {
  UpdatesType: "DataStoreChange";
  VariableName: ProtocolString;
  UpdateCount: number;
  TheNewVariableValue: "String";
  _anon: string;
} | {
  UpdatesType: "DataStoreRemoval";
  VariableName: ProtocolString;
})[];
}
export interface PacketGraphicsOverrideParameter {
  ParameterKeyframeValues: {
  key: number;
  value: Vec3;
}[];
  FloatValue: number | undefined;
  Vec3Value: Vec3 | undefined;
  BiomeIdentifier: ProtocolString;
  PlayerIdentifier: ProtocolString | undefined;
  IdentifierForParameter: GraphicsOverrideParameterTypeEnum;
  ResetParameter: boolean;
}
export interface PacketServerboundDataStore {
  Update: BedrockDDUIDataStoreUpdate;
}
export interface PacketClientboundDataDrivenUIShowScreen {
  ScreenId: ProtocolString;
  FormId: number;
  DataInstanceId: number | undefined;
}
export interface PacketClientboundDataDrivenUICloseScreen {
  FormId: number | undefined;
}
export interface PacketClientboundDataDrivenUIReload {

}
export interface PacketClientboundTextureShift {
  ActionID: ClientboundTextureShiftPacketPayloadActionEnum;
  CollectionName: ProtocolString;
  FromStep: ProtocolString;
  ToStep: ProtocolString;
  AllSteps: ProtocolString[];
  CurrentLengthInTicks: bigint;
  TotalLengthInTicks: bigint;
  Enabled: boolean;
}
export interface PacketVoxelShapes {
  Shapes: VoxelShapesSerializableVoxelShape[];
  NameMap: {
  key: ProtocolString;
  value: VoxelShapesRegistryHandle;
}[];
  CustomShapeCount: number;
}
export interface PacketCameraSpline {
  CameraDataSplines: SharedTypesV1260CameraSplineDefinition[];
}
export interface PacketCameraAimAssistActorPriority {
  CameraAimAssistActorPriorityList: CameraAimAssistActorPriorityPriorityData[];
}
export interface PacketResourcePacksReadyForValidation {

}
export interface PacketLocatorBar {
  Waypoints: LocatorBarWaypointPayload[];
}
export interface PacketPartyChanged {
  PartyInfo: PlayerPartyInfo | undefined;
}
export interface PacketServerboundDataDrivenScreenClosed {
  FormId: number;
  CloseReason: DataDrivenScreenClosedReasonStringEnum;
}
export type PacketSyncWorldClocks = {
  Data: "SyncStateData";
  ClockData: SyncWorldClockStateData[];
} | {
  Data: "InitializeRegistryData";
  ClockData: WorldClockData[];
} | {
  Data: "AddTimeMarkerData";
  ClockId: bigint;
  TimeMarkers: TimeMarkerData[];
} | {
  Data: "RemoveTimeMarkerData";
  ClockId: bigint;
  TimeMarkerIds: bigint[];
};
export type PacketClientboundAttributeLayerSync = {
  Data: "UpdateAttributeLayersData";
  AttributeLayers: EASAttributeLayerData[];
} | {
  Data: "UpdateAttributeLayerSettingsData";
  AttributeLayerName: ProtocolString;
  AttributeLayerDimension: DimensionType;
  AttributesLayerSettings: EASAttributeLayerSettings;
} | {
  Data: "UpdateEnvironmentAttributesData";
  AttributeLayerName: ProtocolString;
  AttributeLayerDimension: DimensionType;
  Attributes: EASEnvironmentAttributeData[];
} | {
  Data: "RemoveEnvironmentAttributesData";
  AttributeLayerName: ProtocolString;
  AttributeLayerDimension: DimensionType;
  Attributes: ProtocolString[];
};
export interface PacketServerStoreInfo {
  ClientStoreEntryPointConfiguration: ServerConfigurationClientStoreEntryPointConfiguration | undefined;
}
export interface PacketServerPresenceInfo {
  PresenceConfiguration: ServerConfigurationPresenceConfiguration | undefined;
}
export type PacketClientboundUpdateSoundData = {
  ServerSoundHandle: ServerSoundHandle;
  Event: "Stop";
  Type: SoundDataEventTypeEnum;
} | {
  ServerSoundHandle: ServerSoundHandle;
  Event: "SetVolume";
  Type: SoundDataEventTypeEnum;
  Volume: number;
} | {
  ServerSoundHandle: ServerSoundHandle;
  Event: "SetPitch";
  Type: SoundDataEventTypeEnum;
  Pitch: number;
} | {
  ServerSoundHandle: ServerSoundHandle;
  Event: "Fade";
  Type: SoundDataEventTypeEnum;
  Duration: number;
  TargetVolume: number;
} | {
  ServerSoundHandle: ServerSoundHandle;
  Event: "SeekTo";
  Type: SoundDataEventTypeEnum;
  Seconds: number;
} | {
  ServerSoundHandle: ServerSoundHandle;
  Event: "Pause";
  Type: SoundDataEventTypeEnum;
} | {
  ServerSoundHandle: ServerSoundHandle;
  Event: "Resume";
  Type: SoundDataEventTypeEnum;
};
export interface PacketSendPartyDestinationCookie {
  Cookie: ProtocolString;
  Intent: PartyDestinationCookieIntentStringEnum;
  DestinationName: ProtocolString;
}
export interface PacketPartyDestinationCookieResponse {
  Cookie: ProtocolString;
  Accepted: boolean;
}
export interface PacketSetPlayerFurnaceOptions {
  FurnaceType: SetPlayerFurnaceOptionsPacketPayloadFurnaceTypeEnum;
  FurnaceOptions: FurnaceOptions;
}
export interface PacketRecordStarted {
  BlockPosition: BlockPos;
  ServerSoundHandle: ServerSoundHandle;
}
export interface PacketClientboundMatchmakingState {
  State: MatchmakingStateEnum;
  DestinationName: ProtocolString;
  Options: MatchmakingStateOptions | undefined;
}
export interface PacketServerboundStonecutterSetRecipe {
  ContainerId: number;
  RecipeIndex: number;
}
export interface PacketClientboundStonecutterSetRecipe {
  PlayerId: ActorUniqueID;
  ContainerId: number;
  RecipeIndex: number;
}
export interface PacketServerboundMatchmakingCancel {

}
export interface PacketSetPassengerOfBlock {
  Passenger: ActorUniqueID;
  PassengerOfBlockData: PassengerOfBlockArguments | undefined;
}
export interface PacketServerboundCursorItemDrag {
  State: CursorItemDragStateEnum;
}
export interface PacketClientboundPlayAudioContent {
  SharedMetadata: AudioSignedAudioContent;
  PlaybackContent: AudioSignedAudioContent;
  PlaybackType: AudioContentPlaybackTypeStringEnum;
  PlaySound: {
  Name: ProtocolString;
  Position: BlockPos;
  Volume: number;
  Pitch: number;
  LoopCount: number;
  BypassListenerRangeCheck: boolean;
  ServerSoundHandle: ServerSoundHandle | undefined;
  PlaybackPositionSeconds: number | undefined;
  StartDelaySeconds: number | undefined;
  AttachOptions: SoundAttachOptions | undefined;
};
}
export interface PacketServerboundRegisterAudioContent {
  Registrations: AudioContentRegistrationEntry[];
}
export interface PacketChat {
  SignedChat: ChatPacketPayloadSignedChat;
  RoomId: ProtocolString | undefined;
  Formatting: ChatPacketPayloadChatFormatting | undefined;
}
export interface PacketServerboundRequestOnlineMusicPlayback {
  RequestID: number;
  SoundEventName: ProtocolString;
}
export interface PacketClientboundOnlineMusicPlaybackResponse {
  RequestID: number;
  State: MusicPlaybackStateStringEnum;
  SharedMetadata: AudioSignedAudioContent;
  PlaybackContent: AudioSignedAudioContent;
}
export interface PacketPlayerToggleArmorVisibilityRequest {
  HideArmor: boolean;
}
export interface PacketClientboundMusicPlaybackFailure {
  Failures: MusicPlaybackFailureEntry[];
}
export interface PacketVirtualContainerOpen {
  ContainerId: number;
  SessionId: bigint;
  Title: ProtocolString;
  Slots: CerealizerNetworkItemStackDescriptorSerializedData[];
}
export interface PacketVirtualContainerClose {
  SessionId: bigint;
  Kind: VirtualContainerCloseKindEnum;
  Cause: VirtualContainerCloseCauseEnum;
}

export interface ServerBoundPacketParams {
  "Login": PacketLogin;
  "PlayStatus": PacketPlayStatus;
  "ClientToServerHandshake": PacketClientToServerHandshake;
  "Disconnect": PacketDisconnect;
  "ResourcePacksInfo": PacketResourcePacksInfo;
  "ResourcePackStack": PacketResourcePackStack;
  "ResourcePackClientResponse": PacketResourcePackClientResponse;
  "Text": PacketText;
  "SetTime": PacketSetTime;
  "StartGame": PacketStartGame;
  "AddPlayer": PacketAddPlayer;
  "AddActor": PacketAddActor;
  "RemoveActor": PacketRemoveActor;
  "AddItemActor": PacketAddItemActor;
  "ServerPlayerPostMovePosition": PacketServerPlayerPostMovePosition;
  "TakeItemActor": PacketTakeItemActor;
  "MoveActorAbsolute": PacketMoveActorAbsolute;
  "MovePlayer": PacketMovePlayer;
  "UpdateBlock": PacketUpdateBlock;
  "AddPainting": PacketAddPainting;
  "LevelEvent": PacketLevelEvent;
  "BlockEvent": PacketBlockEvent;
  "ActorEvent": PacketActorEvent;
  "MobEffect": PacketMobEffect;
  "UpdateAttributes": PacketUpdateAttributes;
  "InventoryTransaction": PacketInventoryTransaction;
  "MobEquipment": PacketMobEquipment;
  "MobArmorEquipment": PacketMobArmorEquipment;
  "Interact": PacketInteract;
  "BlockPickRequest": PacketBlockPickRequest;
  "ActorPickRequest": PacketActorPickRequest;
  "PlayerAction": PacketPlayerAction;
  "HurtArmor": PacketHurtArmor;
  "SetActorData": PacketSetActorData;
  "SetActorMotion": PacketSetActorMotion;
  "SetActorLink": PacketSetActorLink;
  "SetHealth": PacketSetHealth;
  "SetSpawnPosition": PacketSetSpawnPosition;
  "Animate": PacketAnimate;
  "Respawn": PacketRespawn;
  "ContainerOpen": PacketContainerOpen;
  "ContainerClose": PacketContainerClose;
  "PlayerHotbar": PacketPlayerHotbar;
  "InventoryContent": PacketInventoryContent;
  "InventorySlot": PacketInventorySlot;
  "ContainerSetData": PacketContainerSetData;
  "CraftingData": PacketCraftingData;
  "GuiDataPickItem": PacketGuiDataPickItem;
  "BlockActorData": PacketBlockActorData;
  "LevelChunk": PacketLevelChunk;
  "SetCommandsEnabled": PacketSetCommandsEnabled;
  "SetDifficulty": PacketSetDifficulty;
  "ChangeDimension": PacketChangeDimension;
  "SetPlayerGameType": PacketSetPlayerGameType;
  "PlayerList": PacketPlayerList;
  "SimpleEvent": PacketSimpleEvent;
  "LegacyTelemetryEvent": PacketLegacyTelemetryEvent;
  "SpawnExperienceOrb": PacketSpawnExperienceOrb;
  "MapInfoRequest": PacketMapInfoRequest;
  "RequestChunkRadius": PacketRequestChunkRadius;
  "ChunkRadiusUpdated": PacketChunkRadiusUpdated;
  "GameRulesChanged": PacketGameRulesChanged;
  "Camera": PacketCamera;
  "BossEvent": PacketBossEvent;
  "ShowCredits": PacketShowCredits;
  "AvailableCommands": PacketAvailableCommands;
  "CommandRequest": PacketCommandRequest;
  "CommandBlockUpdate": PacketCommandBlockUpdate;
  "CommandOutput": PacketCommandOutput;
  "UpdateTrade": PacketUpdateTrade;
  "UpdateEquip": PacketUpdateEquip;
  "ResourcePackDataInfo": PacketResourcePackDataInfo;
  "ResourcePackChunkData": PacketResourcePackChunkData;
  "ResourcePackChunkRequest": PacketResourcePackChunkRequest;
  "Transfer": PacketTransfer;
  "PlaySound": PacketPlaySound;
  "StopSound": PacketStopSound;
  "SetTitle": PacketSetTitle;
  "AddBehaviorTree": PacketAddBehaviorTree;
  "StructureBlockUpdate": PacketStructureBlockUpdate;
  "ShowStoreOffer": PacketShowStoreOffer;
  "PurchaseReceipt": PacketPurchaseReceipt;
  "PlayerSkin": PacketPlayerSkin;
  "SubClientLogin": PacketSubClientLogin;
  "AutomationClientConnect": PacketAutomationClientConnect;
  "SetLastHurtBy": PacketSetLastHurtBy;
  "BookEdit": PacketBookEdit;
  "NpcRequest": PacketNpcRequest;
  "PhotoTransfer": PacketPhotoTransfer;
  "ModalFormRequest": PacketModalFormRequest;
  "ModalFormResponse": PacketModalFormResponse;
  "ServerSettingsRequest": PacketServerSettingsRequest;
  "ServerSettingsResponse": PacketServerSettingsResponse;
  "ShowProfile": PacketShowProfile;
  "SetDefaultGameType": PacketSetDefaultGameType;
  "RemoveObjective": PacketRemoveObjective;
  "SetDisplayObjective": PacketSetDisplayObjective;
  "SetScore": PacketSetScore;
  "LabTable": PacketLabTable;
  "UpdateBlockSynced": PacketUpdateBlockSynced;
  "MoveActorDelta": PacketMoveActorDelta;
  "SetScoreboardIdentity": PacketSetScoreboardIdentity;
  "SetLocalPlayerAsInitialized": PacketSetLocalPlayerAsInitialized;
  "UpdateSoftEnum": PacketUpdateSoftEnum;
  "NetworkStackLatency": PacketNetworkStackLatency;
  "SpawnParticleEffect": PacketSpawnParticleEffect;
  "AvailableActorIdentifiers": PacketAvailableActorIdentifiers;
  "NetworkChunkPublisherUpdate": PacketNetworkChunkPublisherUpdate;
  "BiomeDefinitionList": PacketBiomeDefinitionList;
  "LevelSoundEvent": PacketLevelSoundEvent;
  "LevelEventGeneric": PacketLevelEventGeneric;
  "LecternUpdate": PacketLecternUpdate;
  "ClientCacheStatus": PacketClientCacheStatus;
  "OnScreenTextureAnimation": PacketOnScreenTextureAnimation;
  "MapCreateLockedCopy": PacketMapCreateLockedCopy;
  "StructureTemplateDataRequest": PacketStructureTemplateDataRequest;
  "StructureTemplateDataResponse": PacketStructureTemplateDataResponse;
  "ClientCacheBlobStatus": PacketClientCacheBlobStatus;
  "ClientCacheMissResponse": PacketClientCacheMissResponse;
  "EducationSettings": PacketEducationSettings;
  "Emote": PacketEmote;
  "MultiplayerSettings": PacketMultiplayerSettings;
  "SettingsCommand": PacketSettingsCommand;
  "AnvilDamage": PacketAnvilDamage;
  "CompletedUsingItem": PacketCompletedUsingItem;
  "NetworkSettings": PacketNetworkSettings;
  "PlayerAuthInput": PacketPlayerAuthInput;
  "CreativeContent": PacketCreativeContent;
  "PlayerEnchantOptions": PacketPlayerEnchantOptions;
  "ItemStackRequest": PacketItemStackRequest;
  "ItemStackResponse": PacketItemStackResponse;
  "PlayerArmorDamage": PacketPlayerArmorDamage;
  "CodeBuilder": PacketCodeBuilder;
  "UpdatePlayerGameType": PacketUpdatePlayerGameType;
  "EmoteList": PacketEmoteList;
  "PositionTrackingDBServerBroadcast": PacketPositionTrackingDBServerBroadcast;
  "PositionTrackingDBClientRequest": PacketPositionTrackingDBClientRequest;
  "DebugInfo": PacketDebugInfo;
  "PacketViolationWarning": PacketPacketViolationWarning;
  "MotionPredictionHints": PacketMotionPredictionHints;
  "AnimateEntity": PacketAnimateEntity;
  "CameraShake": PacketCameraShake;
  "PlayerFog": PacketPlayerFog;
  "CorrectPlayerMovePrediction": PacketCorrectPlayerMovePrediction;
  "ItemRegistry": PacketItemRegistry;
  "SyncActorProperty": PacketSyncActorProperty;
  "SimulationType": PacketSimulationType;
  "NpcDialogue": PacketNpcDialogue;
  "EduUriResource": PacketEduUriResource;
  "CreatePhoto": PacketCreatePhoto;
  "UpdateSubChunkBlocks": PacketUpdateSubChunkBlocks;
  "SubChunk": PacketSubChunk;
  "SubChunkRequest": PacketSubChunkRequest;
  "PlayerStartItemCooldown": PacketPlayerStartItemCooldown;
  "ScriptMessage": PacketScriptMessage;
  "CodeBuilderSource": PacketCodeBuilderSource;
  "TickingAreasLoadStatus": PacketTickingAreasLoadStatus;
  "DimensionData": PacketDimensionData;
  "AgentActionEvent": PacketAgentActionEvent;
  "ChangeMobProperty": PacketChangeMobProperty;
  "LessonProgress": PacketLessonProgress;
  "RequestAbility": PacketRequestAbility;
  "RequestPermissions": PacketRequestPermissions;
  "ToastRequest": PacketToastRequest;
  "UpdateAbilities": PacketUpdateAbilities;
  "UpdateAdventureSettings": PacketUpdateAdventureSettings;
  "DeathInfo": PacketDeathInfo;
  "EditorNetwork": PacketEditorNetwork;
  "FeatureRegistry": PacketFeatureRegistry;
  "ServerStats": PacketServerStats;
  "RequestNetworkSettings": PacketRequestNetworkSettings;
  "GameTestRequest": PacketGameTestRequest;
  "GameTestResults": PacketGameTestResults;
  "UpdateClientInputLocks": PacketUpdateClientInputLocks;
  "CameraPresets": PacketCameraPresets;
  "UnlockedRecipes": PacketUnlockedRecipes;
  "CameraInstruction": PacketCameraInstruction;
  "TrimData": PacketTrimData;
  "OpenSign": PacketOpenSign;
  "AgentAnimation": PacketAgentAnimation;
  "RefreshEntitlements": PacketRefreshEntitlements;
  "PlayerToggleCrafterSlotRequest": PacketPlayerToggleCrafterSlotRequest;
  "SetPlayerInventoryOptions": PacketSetPlayerInventoryOptions;
  "SetHud": PacketSetHud;
  "AwardAchievement": PacketAwardAchievement;
  "ServerboundLoadingScreen": PacketServerboundLoadingScreen;
  "JigsawStructureData": PacketJigsawStructureData;
  "CurrentStructureFeature": PacketCurrentStructureFeature;
  "ServerboundDiagnostics": PacketServerboundDiagnostics;
  "CameraAimAssist": PacketCameraAimAssist;
  "ContainerRegistryCleanup": PacketContainerRegistryCleanup;
  "MovementEffect": PacketMovementEffect;
  "CameraAimAssistPresets": PacketCameraAimAssistPresets;
  "ClientCameraAimAssist": PacketClientCameraAimAssist;
  "ClientMovementPredictionSync": PacketClientMovementPredictionSync;
  "UpdateClientOptions": PacketUpdateClientOptions;
  "PlayerVideoCapture": PacketPlayerVideoCapture;
  "PlayerUpdateEntityOverrides": PacketPlayerUpdateEntityOverrides;
  "PlayerLocation": PacketPlayerLocation;
  "PrimitiveShapes": PacketPrimitiveShapes;
  "ServerboundPackSettingChange": PacketServerboundPackSettingChange;
  "GraphicsOverrideParameter": PacketGraphicsOverrideParameter;
  "ServerboundDataStore": PacketServerboundDataStore;
  "VoxelShapes": PacketVoxelShapes;
  "CameraSpline": PacketCameraSpline;
  "CameraAimAssistActorPriority": PacketCameraAimAssistActorPriority;
  "ResourcePacksReadyForValidation": PacketResourcePacksReadyForValidation;
  "LocatorBar": PacketLocatorBar;
  "PartyChanged": PacketPartyChanged;
  "ServerboundDataDrivenScreenClosed": PacketServerboundDataDrivenScreenClosed;
  "SyncWorldClocks": PacketSyncWorldClocks;
  "ServerStoreInfo": PacketServerStoreInfo;
  "ServerPresenceInfo": PacketServerPresenceInfo;
  "SendPartyDestinationCookie": PacketSendPartyDestinationCookie;
  "PartyDestinationCookieResponse": PacketPartyDestinationCookieResponse;
  "SetPlayerFurnaceOptions": PacketSetPlayerFurnaceOptions;
  "RecordStarted": PacketRecordStarted;
  "ServerboundStonecutterSetRecipe": PacketServerboundStonecutterSetRecipe;
  "ServerboundMatchmakingCancel": PacketServerboundMatchmakingCancel;
  "SetPassengerOfBlock": PacketSetPassengerOfBlock;
  "ServerboundCursorItemDrag": PacketServerboundCursorItemDrag;
  "ServerboundRegisterAudioContent": PacketServerboundRegisterAudioContent;
  "Chat": PacketChat;
  "ServerboundRequestOnlineMusicPlayback": PacketServerboundRequestOnlineMusicPlayback;
  "PlayerToggleArmorVisibilityRequest": PacketPlayerToggleArmorVisibilityRequest;
  "VirtualContainerOpen": PacketVirtualContainerOpen;
  "VirtualContainerClose": PacketVirtualContainerClose;
}

export interface ClientBoundPacketParams {
  "Login": PacketLogin;
  "PlayStatus": PacketPlayStatus;
  "ServerToClientHandshake": PacketServerToClientHandshake;
  "Disconnect": PacketDisconnect;
  "ResourcePacksInfo": PacketResourcePacksInfo;
  "ResourcePackStack": PacketResourcePackStack;
  "ResourcePackClientResponse": PacketResourcePackClientResponse;
  "Text": PacketText;
  "SetTime": PacketSetTime;
  "StartGame": PacketStartGame;
  "AddPlayer": PacketAddPlayer;
  "AddActor": PacketAddActor;
  "RemoveActor": PacketRemoveActor;
  "AddItemActor": PacketAddItemActor;
  "ServerPlayerPostMovePosition": PacketServerPlayerPostMovePosition;
  "TakeItemActor": PacketTakeItemActor;
  "MoveActorAbsolute": PacketMoveActorAbsolute;
  "MovePlayer": PacketMovePlayer;
  "UpdateBlock": PacketUpdateBlock;
  "AddPainting": PacketAddPainting;
  "LevelEvent": PacketLevelEvent;
  "BlockEvent": PacketBlockEvent;
  "ActorEvent": PacketActorEvent;
  "MobEffect": PacketMobEffect;
  "UpdateAttributes": PacketUpdateAttributes;
  "InventoryTransaction": PacketInventoryTransaction;
  "MobEquipment": PacketMobEquipment;
  "MobArmorEquipment": PacketMobArmorEquipment;
  "Interact": PacketInteract;
  "BlockPickRequest": PacketBlockPickRequest;
  "ActorPickRequest": PacketActorPickRequest;
  "PlayerAction": PacketPlayerAction;
  "HurtArmor": PacketHurtArmor;
  "SetActorData": PacketSetActorData;
  "SetActorMotion": PacketSetActorMotion;
  "SetActorLink": PacketSetActorLink;
  "SetHealth": PacketSetHealth;
  "SetSpawnPosition": PacketSetSpawnPosition;
  "Animate": PacketAnimate;
  "Respawn": PacketRespawn;
  "ContainerOpen": PacketContainerOpen;
  "ContainerClose": PacketContainerClose;
  "PlayerHotbar": PacketPlayerHotbar;
  "InventoryContent": PacketInventoryContent;
  "InventorySlot": PacketInventorySlot;
  "ContainerSetData": PacketContainerSetData;
  "CraftingData": PacketCraftingData;
  "GuiDataPickItem": PacketGuiDataPickItem;
  "BlockActorData": PacketBlockActorData;
  "LevelChunk": PacketLevelChunk;
  "SetCommandsEnabled": PacketSetCommandsEnabled;
  "SetDifficulty": PacketSetDifficulty;
  "ChangeDimension": PacketChangeDimension;
  "SetPlayerGameType": PacketSetPlayerGameType;
  "PlayerList": PacketPlayerList;
  "SimpleEvent": PacketSimpleEvent;
  "LegacyTelemetryEvent": PacketLegacyTelemetryEvent;
  "SpawnExperienceOrb": PacketSpawnExperienceOrb;
  "ClientboundMapItemData": PacketClientboundMapItemData;
  "MapInfoRequest": PacketMapInfoRequest;
  "RequestChunkRadius": PacketRequestChunkRadius;
  "ChunkRadiusUpdated": PacketChunkRadiusUpdated;
  "GameRulesChanged": PacketGameRulesChanged;
  "Camera": PacketCamera;
  "BossEvent": PacketBossEvent;
  "ShowCredits": PacketShowCredits;
  "AvailableCommands": PacketAvailableCommands;
  "CommandRequest": PacketCommandRequest;
  "CommandBlockUpdate": PacketCommandBlockUpdate;
  "CommandOutput": PacketCommandOutput;
  "UpdateTrade": PacketUpdateTrade;
  "UpdateEquip": PacketUpdateEquip;
  "ResourcePackDataInfo": PacketResourcePackDataInfo;
  "ResourcePackChunkData": PacketResourcePackChunkData;
  "ResourcePackChunkRequest": PacketResourcePackChunkRequest;
  "Transfer": PacketTransfer;
  "PlaySound": PacketPlaySound;
  "StopSound": PacketStopSound;
  "SetTitle": PacketSetTitle;
  "AddBehaviorTree": PacketAddBehaviorTree;
  "StructureBlockUpdate": PacketStructureBlockUpdate;
  "ShowStoreOffer": PacketShowStoreOffer;
  "PurchaseReceipt": PacketPurchaseReceipt;
  "PlayerSkin": PacketPlayerSkin;
  "SubClientLogin": PacketSubClientLogin;
  "AutomationClientConnect": PacketAutomationClientConnect;
  "SetLastHurtBy": PacketSetLastHurtBy;
  "BookEdit": PacketBookEdit;
  "NpcRequest": PacketNpcRequest;
  "PhotoTransfer": PacketPhotoTransfer;
  "ModalFormRequest": PacketModalFormRequest;
  "ModalFormResponse": PacketModalFormResponse;
  "ServerSettingsRequest": PacketServerSettingsRequest;
  "ServerSettingsResponse": PacketServerSettingsResponse;
  "ShowProfile": PacketShowProfile;
  "SetDefaultGameType": PacketSetDefaultGameType;
  "RemoveObjective": PacketRemoveObjective;
  "SetDisplayObjective": PacketSetDisplayObjective;
  "SetScore": PacketSetScore;
  "LabTable": PacketLabTable;
  "UpdateBlockSynced": PacketUpdateBlockSynced;
  "MoveActorDelta": PacketMoveActorDelta;
  "SetScoreboardIdentity": PacketSetScoreboardIdentity;
  "SetLocalPlayerAsInitialized": PacketSetLocalPlayerAsInitialized;
  "UpdateSoftEnum": PacketUpdateSoftEnum;
  "NetworkStackLatency": PacketNetworkStackLatency;
  "SpawnParticleEffect": PacketSpawnParticleEffect;
  "AvailableActorIdentifiers": PacketAvailableActorIdentifiers;
  "NetworkChunkPublisherUpdate": PacketNetworkChunkPublisherUpdate;
  "BiomeDefinitionList": PacketBiomeDefinitionList;
  "LevelSoundEvent": PacketLevelSoundEvent;
  "LevelEventGeneric": PacketLevelEventGeneric;
  "LecternUpdate": PacketLecternUpdate;
  "ClientCacheStatus": PacketClientCacheStatus;
  "OnScreenTextureAnimation": PacketOnScreenTextureAnimation;
  "MapCreateLockedCopy": PacketMapCreateLockedCopy;
  "StructureTemplateDataRequest": PacketStructureTemplateDataRequest;
  "StructureTemplateDataResponse": PacketStructureTemplateDataResponse;
  "ClientCacheBlobStatus": PacketClientCacheBlobStatus;
  "ClientCacheMissResponse": PacketClientCacheMissResponse;
  "EducationSettings": PacketEducationSettings;
  "Emote": PacketEmote;
  "MultiplayerSettings": PacketMultiplayerSettings;
  "SettingsCommand": PacketSettingsCommand;
  "AnvilDamage": PacketAnvilDamage;
  "CompletedUsingItem": PacketCompletedUsingItem;
  "NetworkSettings": PacketNetworkSettings;
  "PlayerAuthInput": PacketPlayerAuthInput;
  "CreativeContent": PacketCreativeContent;
  "PlayerEnchantOptions": PacketPlayerEnchantOptions;
  "ItemStackRequest": PacketItemStackRequest;
  "ItemStackResponse": PacketItemStackResponse;
  "PlayerArmorDamage": PacketPlayerArmorDamage;
  "CodeBuilder": PacketCodeBuilder;
  "UpdatePlayerGameType": PacketUpdatePlayerGameType;
  "EmoteList": PacketEmoteList;
  "PositionTrackingDBServerBroadcast": PacketPositionTrackingDBServerBroadcast;
  "PositionTrackingDBClientRequest": PacketPositionTrackingDBClientRequest;
  "DebugInfo": PacketDebugInfo;
  "PacketViolationWarning": PacketPacketViolationWarning;
  "MotionPredictionHints": PacketMotionPredictionHints;
  "AnimateEntity": PacketAnimateEntity;
  "CameraShake": PacketCameraShake;
  "PlayerFog": PacketPlayerFog;
  "CorrectPlayerMovePrediction": PacketCorrectPlayerMovePrediction;
  "ItemRegistry": PacketItemRegistry;
  "ClientboundDebugRenderer": PacketClientboundDebugRenderer;
  "SyncActorProperty": PacketSyncActorProperty;
  "SimulationType": PacketSimulationType;
  "NpcDialogue": PacketNpcDialogue;
  "EduUriResource": PacketEduUriResource;
  "CreatePhoto": PacketCreatePhoto;
  "UpdateSubChunkBlocks": PacketUpdateSubChunkBlocks;
  "SubChunk": PacketSubChunk;
  "SubChunkRequest": PacketSubChunkRequest;
  "PlayerStartItemCooldown": PacketPlayerStartItemCooldown;
  "ScriptMessage": PacketScriptMessage;
  "CodeBuilderSource": PacketCodeBuilderSource;
  "TickingAreasLoadStatus": PacketTickingAreasLoadStatus;
  "DimensionData": PacketDimensionData;
  "AgentActionEvent": PacketAgentActionEvent;
  "ChangeMobProperty": PacketChangeMobProperty;
  "LessonProgress": PacketLessonProgress;
  "RequestAbility": PacketRequestAbility;
  "RequestPermissions": PacketRequestPermissions;
  "ToastRequest": PacketToastRequest;
  "UpdateAbilities": PacketUpdateAbilities;
  "UpdateAdventureSettings": PacketUpdateAdventureSettings;
  "DeathInfo": PacketDeathInfo;
  "EditorNetwork": PacketEditorNetwork;
  "FeatureRegistry": PacketFeatureRegistry;
  "ServerStats": PacketServerStats;
  "RequestNetworkSettings": PacketRequestNetworkSettings;
  "GameTestRequest": PacketGameTestRequest;
  "GameTestResults": PacketGameTestResults;
  "UpdateClientInputLocks": PacketUpdateClientInputLocks;
  "CameraPresets": PacketCameraPresets;
  "UnlockedRecipes": PacketUnlockedRecipes;
  "CameraInstruction": PacketCameraInstruction;
  "TrimData": PacketTrimData;
  "OpenSign": PacketOpenSign;
  "AgentAnimation": PacketAgentAnimation;
  "RefreshEntitlements": PacketRefreshEntitlements;
  "PlayerToggleCrafterSlotRequest": PacketPlayerToggleCrafterSlotRequest;
  "SetPlayerInventoryOptions": PacketSetPlayerInventoryOptions;
  "SetHud": PacketSetHud;
  "AwardAchievement": PacketAwardAchievement;
  "ClientboundCloseForm": PacketClientboundCloseForm;
  "JigsawStructureData": PacketJigsawStructureData;
  "CurrentStructureFeature": PacketCurrentStructureFeature;
  "CameraAimAssist": PacketCameraAimAssist;
  "ContainerRegistryCleanup": PacketContainerRegistryCleanup;
  "MovementEffect": PacketMovementEffect;
  "CameraAimAssistPresets": PacketCameraAimAssistPresets;
  "ClientCameraAimAssist": PacketClientCameraAimAssist;
  "ClientMovementPredictionSync": PacketClientMovementPredictionSync;
  "UpdateClientOptions": PacketUpdateClientOptions;
  "PlayerVideoCapture": PacketPlayerVideoCapture;
  "PlayerUpdateEntityOverrides": PacketPlayerUpdateEntityOverrides;
  "PlayerLocation": PacketPlayerLocation;
  "ClientboundControlSchemeSet": PacketClientboundControlSchemeSet;
  "PrimitiveShapes": PacketPrimitiveShapes;
  "ClientboundDataStore": PacketClientboundDataStore;
  "GraphicsOverrideParameter": PacketGraphicsOverrideParameter;
  "ClientboundDataDrivenUIShowScreen": PacketClientboundDataDrivenUIShowScreen;
  "ClientboundDataDrivenUICloseScreen": PacketClientboundDataDrivenUICloseScreen;
  "ClientboundDataDrivenUIReload": PacketClientboundDataDrivenUIReload;
  "ClientboundTextureShift": PacketClientboundTextureShift;
  "VoxelShapes": PacketVoxelShapes;
  "CameraSpline": PacketCameraSpline;
  "CameraAimAssistActorPriority": PacketCameraAimAssistActorPriority;
  "ResourcePacksReadyForValidation": PacketResourcePacksReadyForValidation;
  "LocatorBar": PacketLocatorBar;
  "PartyChanged": PacketPartyChanged;
  "SyncWorldClocks": PacketSyncWorldClocks;
  "ClientboundAttributeLayerSync": PacketClientboundAttributeLayerSync;
  "ServerStoreInfo": PacketServerStoreInfo;
  "ServerPresenceInfo": PacketServerPresenceInfo;
  "ClientboundUpdateSoundData": PacketClientboundUpdateSoundData;
  "SendPartyDestinationCookie": PacketSendPartyDestinationCookie;
  "PartyDestinationCookieResponse": PacketPartyDestinationCookieResponse;
  "SetPlayerFurnaceOptions": PacketSetPlayerFurnaceOptions;
  "RecordStarted": PacketRecordStarted;
  "ClientboundMatchmakingState": PacketClientboundMatchmakingState;
  "ClientboundStonecutterSetRecipe": PacketClientboundStonecutterSetRecipe;
  "SetPassengerOfBlock": PacketSetPassengerOfBlock;
  "ClientboundPlayAudioContent": PacketClientboundPlayAudioContent;
  "Chat": PacketChat;
  "ClientboundOnlineMusicPlaybackResponse": PacketClientboundOnlineMusicPlaybackResponse;
  "PlayerToggleArmorVisibilityRequest": PacketPlayerToggleArmorVisibilityRequest;
  "ClientboundMusicPlaybackFailure": PacketClientboundMusicPlaybackFailure;
  "VirtualContainerOpen": PacketVirtualContainerOpen;
  "VirtualContainerClose": PacketVirtualContainerClose;
}

export type PacketOf<N extends PacketName> =
  N extends keyof ServerBoundPacketParams ? ServerBoundPacketParams[N] :
  N extends keyof ClientBoundPacketParams ? ClientBoundPacketParams[N] : never

export type AnyPacket =
  { [N in keyof ServerBoundPacketParams]: { name: N; params: ServerBoundPacketParams[N] } }[keyof ServerBoundPacketParams] |
  { [N in keyof ClientBoundPacketParams]: { name: N; params: ClientBoundPacketParams[N] } }[keyof ClientBoundPacketParams]
