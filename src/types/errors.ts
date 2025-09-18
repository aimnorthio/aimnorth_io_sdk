export enum OptionsContractError {
  SystemAlreadyInitialized = 6000,
  NotManager = 6001,
}

export const ERROR_MESSAGES = {
  [OptionsContractError.SystemAlreadyInitialized]: "System already initialized",
  [OptionsContractError.NotManager]: "Not manager",
} as const; 