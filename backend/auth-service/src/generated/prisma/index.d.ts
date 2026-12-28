
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Identifier
 * 
 */
export type Identifier = $Result.DefaultSelection<Prisma.$IdentifierPayload>
/**
 * Model SignupRiskEvaluation
 * 
 */
export type SignupRiskEvaluation = $Result.DefaultSelection<Prisma.$SignupRiskEvaluationPayload>
/**
 * Model OtpChallenge
 * 
 */
export type OtpChallenge = $Result.DefaultSelection<Prisma.$OtpChallengePayload>
/**
 * Model PasswordResetToken
 * 
 */
export type PasswordResetToken = $Result.DefaultSelection<Prisma.$PasswordResetTokenPayload>
/**
 * Model TrustedDevice
 * 
 */
export type TrustedDevice = $Result.DefaultSelection<Prisma.$TrustedDevicePayload>
/**
 * Model UserSession
 * 
 */
export type UserSession = $Result.DefaultSelection<Prisma.$UserSessionPayload>
/**
 * Model RefreshToken
 * 
 */
export type RefreshToken = $Result.DefaultSelection<Prisma.$RefreshTokenPayload>
/**
 * Model OauthPkceState
 * 
 */
export type OauthPkceState = $Result.DefaultSelection<Prisma.$OauthPkceStatePayload>
/**
 * Model OauthIdentity
 * 
 */
export type OauthIdentity = $Result.DefaultSelection<Prisma.$OauthIdentityPayload>
/**
 * Model AuthAuditLog
 * 
 */
export type AuthAuditLog = $Result.DefaultSelection<Prisma.$AuthAuditLogPayload>

/**
 * Enums
 */
export namespace $Enums {
  export const UserRole: {
  RIDER: 'RIDER',
  VENDOR: 'VENDOR',
  ADMIN: 'ADMIN'
};

export type UserRole = (typeof UserRole)[keyof typeof UserRole]


export const AuthAccountStatus: {
  PENDING: 'PENDING',
  ACTIVE: 'ACTIVE',
  SUSPENDED: 'SUSPENDED',
  BLOCKED: 'BLOCKED',
  DELETED: 'DELETED'
};

export type AuthAccountStatus = (typeof AuthAccountStatus)[keyof typeof AuthAccountStatus]


export const AuthFlowIntent: {
  CREDENTIALS_SIGNUP: 'CREDENTIALS_SIGNUP',
  CREDENTIALS_SIGNIN: 'CREDENTIALS_SIGNIN',
  GOOGLE_OAUTH_SIGNUP: 'GOOGLE_OAUTH_SIGNUP',
  GOOGLE_OAUTH_SIGNIN: 'GOOGLE_OAUTH_SIGNIN',
  PASSWORD_RECOVERY: 'PASSWORD_RECOVERY',
  PASSWORD_CHANGE: 'PASSWORD_CHANGE',
  ACCOUNT_ACTIVATION: 'ACCOUNT_ACTIVATION',
  ACCOUNT_RECOVERY: 'ACCOUNT_RECOVERY',
  ACCOUNT_DELETION: 'ACCOUNT_DELETION',
  OTP_VERIFICATION: 'OTP_VERIFICATION',
  OTP_RESEND: 'OTP_RESEND',
  TOKEN_REFRESH: 'TOKEN_REFRESH',
  SESSION_LOGOUT: 'SESSION_LOGOUT',
  SESSION_LOGOUT_ALL: 'SESSION_LOGOUT_ALL',
  SESSION_REVOKE: 'SESSION_REVOKE'
};

export type AuthFlowIntent = (typeof AuthFlowIntent)[keyof typeof AuthFlowIntent]


export const WafSecurityAction: {
  ALLOW: 'ALLOW',
  BLOCK: 'BLOCK',
  CAPTCHA: 'CAPTCHA',
  CHALLENGE: 'CHALLENGE',
  COUNT: 'COUNT'
};

export type WafSecurityAction = (typeof WafSecurityAction)[keyof typeof WafSecurityAction]


export const WafChallengeType: {
  CAPTCHA: 'CAPTCHA',
  JS_CHALLENGE: 'JS_CHALLENGE'
};

export type WafChallengeType = (typeof WafChallengeType)[keyof typeof WafChallengeType]


export const WafChallengeStatus: {
  NOT_APPLICABLE: 'NOT_APPLICABLE',
  PENDING: 'PENDING',
  PASSED: 'PASSED',
  FAILED: 'FAILED',
  EXPIRED: 'EXPIRED'
};

export type WafChallengeStatus = (typeof WafChallengeStatus)[keyof typeof WafChallengeStatus]


export const NginxLimitStatus: {
  ALLOWED: 'ALLOWED',
  RATE_LIMITED: 'RATE_LIMITED',
  CONNECTION_LIMITED: 'CONNECTION_LIMITED',
  REJECTED: 'REJECTED'
};

export type NginxLimitStatus = (typeof NginxLimitStatus)[keyof typeof NginxLimitStatus]


export const GatewayDecisionStatus: {
  ALLOWED: 'ALLOWED',
  RATE_LIMITED: 'RATE_LIMITED',
  REJECTED: 'REJECTED'
};

export type GatewayDecisionStatus = (typeof GatewayDecisionStatus)[keyof typeof GatewayDecisionStatus]


export const GatewayPolicyStatus: {
  ALLOWED: 'ALLOWED',
  DENIED: 'DENIED',
  ERROR: 'ERROR'
};

export type GatewayPolicyStatus = (typeof GatewayPolicyStatus)[keyof typeof GatewayPolicyStatus]


export const RiskDecision: {
  ALLOW: 'ALLOW',
  CHALLENGE_OTP: 'CHALLENGE_OTP',
  REJECT: 'REJECT'
};

export type RiskDecision = (typeof RiskDecision)[keyof typeof RiskDecision]


export const OtpPurpose: {
  EMAIL_VERIF: 'EMAIL_VERIF',
  RISK_CHALLENGE: 'RISK_CHALLENGE',
  STEP_UP_MFA: 'STEP_UP_MFA',
  PASSWORD_RECOVERY: 'PASSWORD_RECOVERY',
  ACCOUNT_RECOVERY: 'ACCOUNT_RECOVERY',
  ACCOUNT_DELETION: 'ACCOUNT_DELETION'
};

export type OtpPurpose = (typeof OtpPurpose)[keyof typeof OtpPurpose]


export const OtpOriginatingFlow: {
  NEW_SIGNUP: 'NEW_SIGNUP',
  EXISTING_SIGNIN: 'EXISTING_SIGNIN',
  ACCOUNT_ACTIVATION: 'ACCOUNT_ACTIVATION',
  ACCOUNT_RECOVERY: 'ACCOUNT_RECOVERY',
  PASSWORD_RECOVERY: 'PASSWORD_RECOVERY',
  ACCOUNT_DELETION: 'ACCOUNT_DELETION'
};

export type OtpOriginatingFlow = (typeof OtpOriginatingFlow)[keyof typeof OtpOriginatingFlow]


export const OauthProvider: {
  GOOGLE: 'GOOGLE'
};

export type OauthProvider = (typeof OauthProvider)[keyof typeof OauthProvider]


export const SessionRevokeReason: {
  CONCURRENCY_LIMIT_EXCEEDED: 'CONCURRENCY_LIMIT_EXCEEDED',
  USER_LOGOUT: 'USER_LOGOUT',
  TOKEN_ROTATION: 'TOKEN_ROTATION',
  REUSE_DETECTED: 'REUSE_DETECTED',
  ADMIN_OR_SECURITY_LOCK: 'ADMIN_OR_SECURITY_LOCK'
};

export type SessionRevokeReason = (typeof SessionRevokeReason)[keyof typeof SessionRevokeReason]


export const OauthLinkMethod: {
  INITIAL_SIGNUP: 'INITIAL_SIGNUP',
  AUTO_VERIFIED_LINK: 'AUTO_VERIFIED_LINK',
  OTP_VERIFIED_LINK: 'OTP_VERIFIED_LINK'
};

export type OauthLinkMethod = (typeof OauthLinkMethod)[keyof typeof OauthLinkMethod]


export const SecurityEventType: {
  SIGNUP_RISK_REJECTED: 'SIGNUP_RISK_REJECTED',
  SIGNUP_RISK_OTP_FAILED: 'SIGNUP_RISK_OTP_FAILED',
  RESTRICTED_ACCOUNT_ACCESS_ATTEMPT: 'RESTRICTED_ACCOUNT_ACCESS_ATTEMPT',
  CREDENTIALS_INVALID_PASSWORD: 'CREDENTIALS_INVALID_PASSWORD',
  OTP_MAX_ATTEMPTS_LOCKOUT: 'OTP_MAX_ATTEMPTS_LOCKOUT',
  OAUTH_STATE_MISMATCH_OR_REPLAY: 'OAUTH_STATE_MISMATCH_OR_REPLAY',
  OAUTH_TOKEN_EXCHANGE_FAILED: 'OAUTH_TOKEN_EXCHANGE_FAILED',
  OAUTH_ID_TOKEN_VALIDATION_FAILED: 'OAUTH_ID_TOKEN_VALIDATION_FAILED',
  OAUTH_UNVERIFIED_EMAIL_REJECTED: 'OAUTH_UNVERIFIED_EMAIL_REJECTED',
  STEP_UP_MFA_LOCKOUT: 'STEP_UP_MFA_LOCKOUT',
  NEW_DEVICE_SIGNIN_DETECTED: 'NEW_DEVICE_SIGNIN_DETECTED',
  SESSION_REVOKED_CONCURRENCY: 'SESSION_REVOKED_CONCURRENCY',
  REFRESH_TOKEN_REUSE_DETECTED: 'REFRESH_TOKEN_REUSE_DETECTED'
};

export type SecurityEventType = (typeof SecurityEventType)[keyof typeof SecurityEventType]

}

export type UserRole = $Enums.UserRole

export const UserRole: typeof $Enums.UserRole

export type AuthAccountStatus = $Enums.AuthAccountStatus

export const AuthAccountStatus: typeof $Enums.AuthAccountStatus

export type AuthFlowIntent = $Enums.AuthFlowIntent

export const AuthFlowIntent: typeof $Enums.AuthFlowIntent

export type WafSecurityAction = $Enums.WafSecurityAction

export const WafSecurityAction: typeof $Enums.WafSecurityAction

export type WafChallengeType = $Enums.WafChallengeType

export const WafChallengeType: typeof $Enums.WafChallengeType

export type WafChallengeStatus = $Enums.WafChallengeStatus

export const WafChallengeStatus: typeof $Enums.WafChallengeStatus

export type NginxLimitStatus = $Enums.NginxLimitStatus

export const NginxLimitStatus: typeof $Enums.NginxLimitStatus

export type GatewayDecisionStatus = $Enums.GatewayDecisionStatus

export const GatewayDecisionStatus: typeof $Enums.GatewayDecisionStatus

export type GatewayPolicyStatus = $Enums.GatewayPolicyStatus

export const GatewayPolicyStatus: typeof $Enums.GatewayPolicyStatus

export type RiskDecision = $Enums.RiskDecision

export const RiskDecision: typeof $Enums.RiskDecision

export type OtpPurpose = $Enums.OtpPurpose

export const OtpPurpose: typeof $Enums.OtpPurpose

export type OtpOriginatingFlow = $Enums.OtpOriginatingFlow

export const OtpOriginatingFlow: typeof $Enums.OtpOriginatingFlow

export type OauthProvider = $Enums.OauthProvider

export const OauthProvider: typeof $Enums.OauthProvider

export type SessionRevokeReason = $Enums.SessionRevokeReason

export const SessionRevokeReason: typeof $Enums.SessionRevokeReason

export type OauthLinkMethod = $Enums.OauthLinkMethod

export const OauthLinkMethod: typeof $Enums.OauthLinkMethod

export type SecurityEventType = $Enums.SecurityEventType

export const SecurityEventType: typeof $Enums.SecurityEventType

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Identifiers
 * const identifiers = await prisma.identifier.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   * 
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Identifiers
   * const identifiers = await prisma.identifier.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.identifier`: Exposes CRUD operations for the **Identifier** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Identifiers
    * const identifiers = await prisma.identifier.findMany()
    * ```
    */
  get identifier(): Prisma.IdentifierDelegate<ExtArgs>;

  /**
   * `prisma.signupRiskEvaluation`: Exposes CRUD operations for the **SignupRiskEvaluation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SignupRiskEvaluations
    * const signupRiskEvaluations = await prisma.signupRiskEvaluation.findMany()
    * ```
    */
  get signupRiskEvaluation(): Prisma.SignupRiskEvaluationDelegate<ExtArgs>;

  /**
   * `prisma.otpChallenge`: Exposes CRUD operations for the **OtpChallenge** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OtpChallenges
    * const otpChallenges = await prisma.otpChallenge.findMany()
    * ```
    */
  get otpChallenge(): Prisma.OtpChallengeDelegate<ExtArgs>;

  /**
   * `prisma.passwordResetToken`: Exposes CRUD operations for the **PasswordResetToken** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more PasswordResetTokens
    * const passwordResetTokens = await prisma.passwordResetToken.findMany()
    * ```
    */
  get passwordResetToken(): Prisma.PasswordResetTokenDelegate<ExtArgs>;

  /**
   * `prisma.trustedDevice`: Exposes CRUD operations for the **TrustedDevice** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more TrustedDevices
    * const trustedDevices = await prisma.trustedDevice.findMany()
    * ```
    */
  get trustedDevice(): Prisma.TrustedDeviceDelegate<ExtArgs>;

  /**
   * `prisma.userSession`: Exposes CRUD operations for the **UserSession** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more UserSessions
    * const userSessions = await prisma.userSession.findMany()
    * ```
    */
  get userSession(): Prisma.UserSessionDelegate<ExtArgs>;

  /**
   * `prisma.refreshToken`: Exposes CRUD operations for the **RefreshToken** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more RefreshTokens
    * const refreshTokens = await prisma.refreshToken.findMany()
    * ```
    */
  get refreshToken(): Prisma.RefreshTokenDelegate<ExtArgs>;

  /**
   * `prisma.oauthPkceState`: Exposes CRUD operations for the **OauthPkceState** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OauthPkceStates
    * const oauthPkceStates = await prisma.oauthPkceState.findMany()
    * ```
    */
  get oauthPkceState(): Prisma.OauthPkceStateDelegate<ExtArgs>;

  /**
   * `prisma.oauthIdentity`: Exposes CRUD operations for the **OauthIdentity** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more OauthIdentities
    * const oauthIdentities = await prisma.oauthIdentity.findMany()
    * ```
    */
  get oauthIdentity(): Prisma.OauthIdentityDelegate<ExtArgs>;

  /**
   * `prisma.authAuditLog`: Exposes CRUD operations for the **AuthAuditLog** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AuthAuditLogs
    * const authAuditLogs = await prisma.authAuditLog.findMany()
    * ```
    */
  get authAuditLog(): Prisma.AuthAuditLogDelegate<ExtArgs>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError
  export import NotFoundError = runtime.NotFoundError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics 
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Identifier: 'Identifier',
    SignupRiskEvaluation: 'SignupRiskEvaluation',
    OtpChallenge: 'OtpChallenge',
    PasswordResetToken: 'PasswordResetToken',
    TrustedDevice: 'TrustedDevice',
    UserSession: 'UserSession',
    RefreshToken: 'RefreshToken',
    OauthPkceState: 'OauthPkceState',
    OauthIdentity: 'OauthIdentity',
    AuthAuditLog: 'AuthAuditLog'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "identifier" | "signupRiskEvaluation" | "otpChallenge" | "passwordResetToken" | "trustedDevice" | "userSession" | "refreshToken" | "oauthPkceState" | "oauthIdentity" | "authAuditLog"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Identifier: {
        payload: Prisma.$IdentifierPayload<ExtArgs>
        fields: Prisma.IdentifierFieldRefs
        operations: {
          findUnique: {
            args: Prisma.IdentifierFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IdentifierPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.IdentifierFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IdentifierPayload>
          }
          findFirst: {
            args: Prisma.IdentifierFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IdentifierPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.IdentifierFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IdentifierPayload>
          }
          findMany: {
            args: Prisma.IdentifierFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IdentifierPayload>[]
          }
          create: {
            args: Prisma.IdentifierCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IdentifierPayload>
          }
          createMany: {
            args: Prisma.IdentifierCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.IdentifierCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IdentifierPayload>[]
          }
          delete: {
            args: Prisma.IdentifierDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IdentifierPayload>
          }
          update: {
            args: Prisma.IdentifierUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IdentifierPayload>
          }
          deleteMany: {
            args: Prisma.IdentifierDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.IdentifierUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.IdentifierUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$IdentifierPayload>
          }
          aggregate: {
            args: Prisma.IdentifierAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateIdentifier>
          }
          groupBy: {
            args: Prisma.IdentifierGroupByArgs<ExtArgs>
            result: $Utils.Optional<IdentifierGroupByOutputType>[]
          }
          count: {
            args: Prisma.IdentifierCountArgs<ExtArgs>
            result: $Utils.Optional<IdentifierCountAggregateOutputType> | number
          }
        }
      }
      SignupRiskEvaluation: {
        payload: Prisma.$SignupRiskEvaluationPayload<ExtArgs>
        fields: Prisma.SignupRiskEvaluationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SignupRiskEvaluationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SignupRiskEvaluationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SignupRiskEvaluationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SignupRiskEvaluationPayload>
          }
          findFirst: {
            args: Prisma.SignupRiskEvaluationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SignupRiskEvaluationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SignupRiskEvaluationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SignupRiskEvaluationPayload>
          }
          findMany: {
            args: Prisma.SignupRiskEvaluationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SignupRiskEvaluationPayload>[]
          }
          create: {
            args: Prisma.SignupRiskEvaluationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SignupRiskEvaluationPayload>
          }
          createMany: {
            args: Prisma.SignupRiskEvaluationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SignupRiskEvaluationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SignupRiskEvaluationPayload>[]
          }
          delete: {
            args: Prisma.SignupRiskEvaluationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SignupRiskEvaluationPayload>
          }
          update: {
            args: Prisma.SignupRiskEvaluationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SignupRiskEvaluationPayload>
          }
          deleteMany: {
            args: Prisma.SignupRiskEvaluationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SignupRiskEvaluationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.SignupRiskEvaluationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SignupRiskEvaluationPayload>
          }
          aggregate: {
            args: Prisma.SignupRiskEvaluationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSignupRiskEvaluation>
          }
          groupBy: {
            args: Prisma.SignupRiskEvaluationGroupByArgs<ExtArgs>
            result: $Utils.Optional<SignupRiskEvaluationGroupByOutputType>[]
          }
          count: {
            args: Prisma.SignupRiskEvaluationCountArgs<ExtArgs>
            result: $Utils.Optional<SignupRiskEvaluationCountAggregateOutputType> | number
          }
        }
      }
      OtpChallenge: {
        payload: Prisma.$OtpChallengePayload<ExtArgs>
        fields: Prisma.OtpChallengeFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OtpChallengeFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OtpChallengePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OtpChallengeFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OtpChallengePayload>
          }
          findFirst: {
            args: Prisma.OtpChallengeFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OtpChallengePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OtpChallengeFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OtpChallengePayload>
          }
          findMany: {
            args: Prisma.OtpChallengeFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OtpChallengePayload>[]
          }
          create: {
            args: Prisma.OtpChallengeCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OtpChallengePayload>
          }
          createMany: {
            args: Prisma.OtpChallengeCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OtpChallengeCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OtpChallengePayload>[]
          }
          delete: {
            args: Prisma.OtpChallengeDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OtpChallengePayload>
          }
          update: {
            args: Prisma.OtpChallengeUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OtpChallengePayload>
          }
          deleteMany: {
            args: Prisma.OtpChallengeDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OtpChallengeUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.OtpChallengeUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OtpChallengePayload>
          }
          aggregate: {
            args: Prisma.OtpChallengeAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOtpChallenge>
          }
          groupBy: {
            args: Prisma.OtpChallengeGroupByArgs<ExtArgs>
            result: $Utils.Optional<OtpChallengeGroupByOutputType>[]
          }
          count: {
            args: Prisma.OtpChallengeCountArgs<ExtArgs>
            result: $Utils.Optional<OtpChallengeCountAggregateOutputType> | number
          }
        }
      }
      PasswordResetToken: {
        payload: Prisma.$PasswordResetTokenPayload<ExtArgs>
        fields: Prisma.PasswordResetTokenFieldRefs
        operations: {
          findUnique: {
            args: Prisma.PasswordResetTokenFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.PasswordResetTokenFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>
          }
          findFirst: {
            args: Prisma.PasswordResetTokenFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.PasswordResetTokenFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>
          }
          findMany: {
            args: Prisma.PasswordResetTokenFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>[]
          }
          create: {
            args: Prisma.PasswordResetTokenCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>
          }
          createMany: {
            args: Prisma.PasswordResetTokenCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.PasswordResetTokenCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>[]
          }
          delete: {
            args: Prisma.PasswordResetTokenDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>
          }
          update: {
            args: Prisma.PasswordResetTokenUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>
          }
          deleteMany: {
            args: Prisma.PasswordResetTokenDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.PasswordResetTokenUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.PasswordResetTokenUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$PasswordResetTokenPayload>
          }
          aggregate: {
            args: Prisma.PasswordResetTokenAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregatePasswordResetToken>
          }
          groupBy: {
            args: Prisma.PasswordResetTokenGroupByArgs<ExtArgs>
            result: $Utils.Optional<PasswordResetTokenGroupByOutputType>[]
          }
          count: {
            args: Prisma.PasswordResetTokenCountArgs<ExtArgs>
            result: $Utils.Optional<PasswordResetTokenCountAggregateOutputType> | number
          }
        }
      }
      TrustedDevice: {
        payload: Prisma.$TrustedDevicePayload<ExtArgs>
        fields: Prisma.TrustedDeviceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TrustedDeviceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TrustedDevicePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TrustedDeviceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TrustedDevicePayload>
          }
          findFirst: {
            args: Prisma.TrustedDeviceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TrustedDevicePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TrustedDeviceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TrustedDevicePayload>
          }
          findMany: {
            args: Prisma.TrustedDeviceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TrustedDevicePayload>[]
          }
          create: {
            args: Prisma.TrustedDeviceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TrustedDevicePayload>
          }
          createMany: {
            args: Prisma.TrustedDeviceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TrustedDeviceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TrustedDevicePayload>[]
          }
          delete: {
            args: Prisma.TrustedDeviceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TrustedDevicePayload>
          }
          update: {
            args: Prisma.TrustedDeviceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TrustedDevicePayload>
          }
          deleteMany: {
            args: Prisma.TrustedDeviceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TrustedDeviceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.TrustedDeviceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TrustedDevicePayload>
          }
          aggregate: {
            args: Prisma.TrustedDeviceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTrustedDevice>
          }
          groupBy: {
            args: Prisma.TrustedDeviceGroupByArgs<ExtArgs>
            result: $Utils.Optional<TrustedDeviceGroupByOutputType>[]
          }
          count: {
            args: Prisma.TrustedDeviceCountArgs<ExtArgs>
            result: $Utils.Optional<TrustedDeviceCountAggregateOutputType> | number
          }
        }
      }
      UserSession: {
        payload: Prisma.$UserSessionPayload<ExtArgs>
        fields: Prisma.UserSessionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.UserSessionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserSessionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.UserSessionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserSessionPayload>
          }
          findFirst: {
            args: Prisma.UserSessionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserSessionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.UserSessionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserSessionPayload>
          }
          findMany: {
            args: Prisma.UserSessionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserSessionPayload>[]
          }
          create: {
            args: Prisma.UserSessionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserSessionPayload>
          }
          createMany: {
            args: Prisma.UserSessionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.UserSessionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserSessionPayload>[]
          }
          delete: {
            args: Prisma.UserSessionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserSessionPayload>
          }
          update: {
            args: Prisma.UserSessionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserSessionPayload>
          }
          deleteMany: {
            args: Prisma.UserSessionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.UserSessionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.UserSessionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$UserSessionPayload>
          }
          aggregate: {
            args: Prisma.UserSessionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateUserSession>
          }
          groupBy: {
            args: Prisma.UserSessionGroupByArgs<ExtArgs>
            result: $Utils.Optional<UserSessionGroupByOutputType>[]
          }
          count: {
            args: Prisma.UserSessionCountArgs<ExtArgs>
            result: $Utils.Optional<UserSessionCountAggregateOutputType> | number
          }
        }
      }
      RefreshToken: {
        payload: Prisma.$RefreshTokenPayload<ExtArgs>
        fields: Prisma.RefreshTokenFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RefreshTokenFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RefreshTokenFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          findFirst: {
            args: Prisma.RefreshTokenFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RefreshTokenFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          findMany: {
            args: Prisma.RefreshTokenFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>[]
          }
          create: {
            args: Prisma.RefreshTokenCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          createMany: {
            args: Prisma.RefreshTokenCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RefreshTokenCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>[]
          }
          delete: {
            args: Prisma.RefreshTokenDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          update: {
            args: Prisma.RefreshTokenUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          deleteMany: {
            args: Prisma.RefreshTokenDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RefreshTokenUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.RefreshTokenUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RefreshTokenPayload>
          }
          aggregate: {
            args: Prisma.RefreshTokenAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRefreshToken>
          }
          groupBy: {
            args: Prisma.RefreshTokenGroupByArgs<ExtArgs>
            result: $Utils.Optional<RefreshTokenGroupByOutputType>[]
          }
          count: {
            args: Prisma.RefreshTokenCountArgs<ExtArgs>
            result: $Utils.Optional<RefreshTokenCountAggregateOutputType> | number
          }
        }
      }
      OauthPkceState: {
        payload: Prisma.$OauthPkceStatePayload<ExtArgs>
        fields: Prisma.OauthPkceStateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OauthPkceStateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OauthPkceStatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OauthPkceStateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OauthPkceStatePayload>
          }
          findFirst: {
            args: Prisma.OauthPkceStateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OauthPkceStatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OauthPkceStateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OauthPkceStatePayload>
          }
          findMany: {
            args: Prisma.OauthPkceStateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OauthPkceStatePayload>[]
          }
          create: {
            args: Prisma.OauthPkceStateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OauthPkceStatePayload>
          }
          createMany: {
            args: Prisma.OauthPkceStateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OauthPkceStateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OauthPkceStatePayload>[]
          }
          delete: {
            args: Prisma.OauthPkceStateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OauthPkceStatePayload>
          }
          update: {
            args: Prisma.OauthPkceStateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OauthPkceStatePayload>
          }
          deleteMany: {
            args: Prisma.OauthPkceStateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OauthPkceStateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.OauthPkceStateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OauthPkceStatePayload>
          }
          aggregate: {
            args: Prisma.OauthPkceStateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOauthPkceState>
          }
          groupBy: {
            args: Prisma.OauthPkceStateGroupByArgs<ExtArgs>
            result: $Utils.Optional<OauthPkceStateGroupByOutputType>[]
          }
          count: {
            args: Prisma.OauthPkceStateCountArgs<ExtArgs>
            result: $Utils.Optional<OauthPkceStateCountAggregateOutputType> | number
          }
        }
      }
      OauthIdentity: {
        payload: Prisma.$OauthIdentityPayload<ExtArgs>
        fields: Prisma.OauthIdentityFieldRefs
        operations: {
          findUnique: {
            args: Prisma.OauthIdentityFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OauthIdentityPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.OauthIdentityFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OauthIdentityPayload>
          }
          findFirst: {
            args: Prisma.OauthIdentityFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OauthIdentityPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.OauthIdentityFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OauthIdentityPayload>
          }
          findMany: {
            args: Prisma.OauthIdentityFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OauthIdentityPayload>[]
          }
          create: {
            args: Prisma.OauthIdentityCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OauthIdentityPayload>
          }
          createMany: {
            args: Prisma.OauthIdentityCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.OauthIdentityCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OauthIdentityPayload>[]
          }
          delete: {
            args: Prisma.OauthIdentityDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OauthIdentityPayload>
          }
          update: {
            args: Prisma.OauthIdentityUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OauthIdentityPayload>
          }
          deleteMany: {
            args: Prisma.OauthIdentityDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.OauthIdentityUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.OauthIdentityUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$OauthIdentityPayload>
          }
          aggregate: {
            args: Prisma.OauthIdentityAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateOauthIdentity>
          }
          groupBy: {
            args: Prisma.OauthIdentityGroupByArgs<ExtArgs>
            result: $Utils.Optional<OauthIdentityGroupByOutputType>[]
          }
          count: {
            args: Prisma.OauthIdentityCountArgs<ExtArgs>
            result: $Utils.Optional<OauthIdentityCountAggregateOutputType> | number
          }
        }
      }
      AuthAuditLog: {
        payload: Prisma.$AuthAuditLogPayload<ExtArgs>
        fields: Prisma.AuthAuditLogFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AuthAuditLogFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuthAuditLogPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AuthAuditLogFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuthAuditLogPayload>
          }
          findFirst: {
            args: Prisma.AuthAuditLogFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuthAuditLogPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AuthAuditLogFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuthAuditLogPayload>
          }
          findMany: {
            args: Prisma.AuthAuditLogFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuthAuditLogPayload>[]
          }
          create: {
            args: Prisma.AuthAuditLogCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuthAuditLogPayload>
          }
          createMany: {
            args: Prisma.AuthAuditLogCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AuthAuditLogCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuthAuditLogPayload>[]
          }
          delete: {
            args: Prisma.AuthAuditLogDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuthAuditLogPayload>
          }
          update: {
            args: Prisma.AuthAuditLogUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuthAuditLogPayload>
          }
          deleteMany: {
            args: Prisma.AuthAuditLogDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AuthAuditLogUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.AuthAuditLogUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AuthAuditLogPayload>
          }
          aggregate: {
            args: Prisma.AuthAuditLogAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAuthAuditLog>
          }
          groupBy: {
            args: Prisma.AuthAuditLogGroupByArgs<ExtArgs>
            result: $Utils.Optional<AuthAuditLogGroupByOutputType>[]
          }
          count: {
            args: Prisma.AuthAuditLogCountArgs<ExtArgs>
            result: $Utils.Optional<AuthAuditLogCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type IdentifierCountOutputType
   */

  export type IdentifierCountOutputType = {
    signupRiskEvaluations: number
    otpChallenges: number
    trustedDevices: number
    sessions: number
    refreshTokens: number
    oauthIdentities: number
    authAuditLogs: number
    passwordResetTokens: number
  }

  export type IdentifierCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    signupRiskEvaluations?: boolean | IdentifierCountOutputTypeCountSignupRiskEvaluationsArgs
    otpChallenges?: boolean | IdentifierCountOutputTypeCountOtpChallengesArgs
    trustedDevices?: boolean | IdentifierCountOutputTypeCountTrustedDevicesArgs
    sessions?: boolean | IdentifierCountOutputTypeCountSessionsArgs
    refreshTokens?: boolean | IdentifierCountOutputTypeCountRefreshTokensArgs
    oauthIdentities?: boolean | IdentifierCountOutputTypeCountOauthIdentitiesArgs
    authAuditLogs?: boolean | IdentifierCountOutputTypeCountAuthAuditLogsArgs
    passwordResetTokens?: boolean | IdentifierCountOutputTypeCountPasswordResetTokensArgs
  }

  // Custom InputTypes
  /**
   * IdentifierCountOutputType without action
   */
  export type IdentifierCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the IdentifierCountOutputType
     */
    select?: IdentifierCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * IdentifierCountOutputType without action
   */
  export type IdentifierCountOutputTypeCountSignupRiskEvaluationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SignupRiskEvaluationWhereInput
  }

  /**
   * IdentifierCountOutputType without action
   */
  export type IdentifierCountOutputTypeCountOtpChallengesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OtpChallengeWhereInput
  }

  /**
   * IdentifierCountOutputType without action
   */
  export type IdentifierCountOutputTypeCountTrustedDevicesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TrustedDeviceWhereInput
  }

  /**
   * IdentifierCountOutputType without action
   */
  export type IdentifierCountOutputTypeCountSessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserSessionWhereInput
  }

  /**
   * IdentifierCountOutputType without action
   */
  export type IdentifierCountOutputTypeCountRefreshTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RefreshTokenWhereInput
  }

  /**
   * IdentifierCountOutputType without action
   */
  export type IdentifierCountOutputTypeCountOauthIdentitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OauthIdentityWhereInput
  }

  /**
   * IdentifierCountOutputType without action
   */
  export type IdentifierCountOutputTypeCountAuthAuditLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuthAuditLogWhereInput
  }

  /**
   * IdentifierCountOutputType without action
   */
  export type IdentifierCountOutputTypeCountPasswordResetTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PasswordResetTokenWhereInput
  }


  /**
   * Count Type SignupRiskEvaluationCountOutputType
   */

  export type SignupRiskEvaluationCountOutputType = {
    oauthPkceStates: number
  }

  export type SignupRiskEvaluationCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    oauthPkceStates?: boolean | SignupRiskEvaluationCountOutputTypeCountOauthPkceStatesArgs
  }

  // Custom InputTypes
  /**
   * SignupRiskEvaluationCountOutputType without action
   */
  export type SignupRiskEvaluationCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SignupRiskEvaluationCountOutputType
     */
    select?: SignupRiskEvaluationCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SignupRiskEvaluationCountOutputType without action
   */
  export type SignupRiskEvaluationCountOutputTypeCountOauthPkceStatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OauthPkceStateWhereInput
  }


  /**
   * Count Type OtpChallengeCountOutputType
   */

  export type OtpChallengeCountOutputType = {
    riskEvaluations: number
  }

  export type OtpChallengeCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    riskEvaluations?: boolean | OtpChallengeCountOutputTypeCountRiskEvaluationsArgs
  }

  // Custom InputTypes
  /**
   * OtpChallengeCountOutputType without action
   */
  export type OtpChallengeCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpChallengeCountOutputType
     */
    select?: OtpChallengeCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * OtpChallengeCountOutputType without action
   */
  export type OtpChallengeCountOutputTypeCountRiskEvaluationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SignupRiskEvaluationWhereInput
  }


  /**
   * Count Type TrustedDeviceCountOutputType
   */

  export type TrustedDeviceCountOutputType = {
    sessions: number
  }

  export type TrustedDeviceCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sessions?: boolean | TrustedDeviceCountOutputTypeCountSessionsArgs
  }

  // Custom InputTypes
  /**
   * TrustedDeviceCountOutputType without action
   */
  export type TrustedDeviceCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrustedDeviceCountOutputType
     */
    select?: TrustedDeviceCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TrustedDeviceCountOutputType without action
   */
  export type TrustedDeviceCountOutputTypeCountSessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserSessionWhereInput
  }


  /**
   * Count Type UserSessionCountOutputType
   */

  export type UserSessionCountOutputType = {
    refreshTokens: number
  }

  export type UserSessionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    refreshTokens?: boolean | UserSessionCountOutputTypeCountRefreshTokensArgs
  }

  // Custom InputTypes
  /**
   * UserSessionCountOutputType without action
   */
  export type UserSessionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserSessionCountOutputType
     */
    select?: UserSessionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * UserSessionCountOutputType without action
   */
  export type UserSessionCountOutputTypeCountRefreshTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RefreshTokenWhereInput
  }


  /**
   * Count Type RefreshTokenCountOutputType
   */

  export type RefreshTokenCountOutputType = {
    children: number
  }

  export type RefreshTokenCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    children?: boolean | RefreshTokenCountOutputTypeCountChildrenArgs
  }

  // Custom InputTypes
  /**
   * RefreshTokenCountOutputType without action
   */
  export type RefreshTokenCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshTokenCountOutputType
     */
    select?: RefreshTokenCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RefreshTokenCountOutputType without action
   */
  export type RefreshTokenCountOutputTypeCountChildrenArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RefreshTokenWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Identifier
   */

  export type AggregateIdentifier = {
    _count: IdentifierCountAggregateOutputType | null
    _avg: IdentifierAvgAggregateOutputType | null
    _sum: IdentifierSumAggregateOutputType | null
    _min: IdentifierMinAggregateOutputType | null
    _max: IdentifierMaxAggregateOutputType | null
  }

  export type IdentifierAvgAggregateOutputType = {
    mfaFailedAttempts: number | null
  }

  export type IdentifierSumAggregateOutputType = {
    mfaFailedAttempts: number | null
  }

  export type IdentifierMinAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    password: string | null
    image: string | null
    role: $Enums.UserRole | null
    isVerified: boolean | null
    emailVerifiedAt: Date | null
    phoneNumber: string | null
    phoneVerifiedAt: Date | null
    accountStatus: $Enums.AuthAccountStatus | null
    passwordChangedAt: Date | null
    suspendedAt: Date | null
    suspensionReason: string | null
    blockedAt: Date | null
    blockedReason: string | null
    deletedAt: Date | null
    mfaFailedAttempts: number | null
    mfaLastFailedAt: Date | null
    mfaLockedUntil: Date | null
    lastLoginAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type IdentifierMaxAggregateOutputType = {
    id: string | null
    name: string | null
    email: string | null
    password: string | null
    image: string | null
    role: $Enums.UserRole | null
    isVerified: boolean | null
    emailVerifiedAt: Date | null
    phoneNumber: string | null
    phoneVerifiedAt: Date | null
    accountStatus: $Enums.AuthAccountStatus | null
    passwordChangedAt: Date | null
    suspendedAt: Date | null
    suspensionReason: string | null
    blockedAt: Date | null
    blockedReason: string | null
    deletedAt: Date | null
    mfaFailedAttempts: number | null
    mfaLastFailedAt: Date | null
    mfaLockedUntil: Date | null
    lastLoginAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type IdentifierCountAggregateOutputType = {
    id: number
    name: number
    email: number
    password: number
    image: number
    role: number
    isVerified: number
    emailVerifiedAt: number
    phoneNumber: number
    phoneVerifiedAt: number
    accountStatus: number
    passwordChangedAt: number
    suspendedAt: number
    suspensionReason: number
    blockedAt: number
    blockedReason: number
    deletedAt: number
    mfaFailedAttempts: number
    mfaLastFailedAt: number
    mfaLockedUntil: number
    lastLoginAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type IdentifierAvgAggregateInputType = {
    mfaFailedAttempts?: true
  }

  export type IdentifierSumAggregateInputType = {
    mfaFailedAttempts?: true
  }

  export type IdentifierMinAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    image?: true
    role?: true
    isVerified?: true
    emailVerifiedAt?: true
    phoneNumber?: true
    phoneVerifiedAt?: true
    accountStatus?: true
    passwordChangedAt?: true
    suspendedAt?: true
    suspensionReason?: true
    blockedAt?: true
    blockedReason?: true
    deletedAt?: true
    mfaFailedAttempts?: true
    mfaLastFailedAt?: true
    mfaLockedUntil?: true
    lastLoginAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type IdentifierMaxAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    image?: true
    role?: true
    isVerified?: true
    emailVerifiedAt?: true
    phoneNumber?: true
    phoneVerifiedAt?: true
    accountStatus?: true
    passwordChangedAt?: true
    suspendedAt?: true
    suspensionReason?: true
    blockedAt?: true
    blockedReason?: true
    deletedAt?: true
    mfaFailedAttempts?: true
    mfaLastFailedAt?: true
    mfaLockedUntil?: true
    lastLoginAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type IdentifierCountAggregateInputType = {
    id?: true
    name?: true
    email?: true
    password?: true
    image?: true
    role?: true
    isVerified?: true
    emailVerifiedAt?: true
    phoneNumber?: true
    phoneVerifiedAt?: true
    accountStatus?: true
    passwordChangedAt?: true
    suspendedAt?: true
    suspensionReason?: true
    blockedAt?: true
    blockedReason?: true
    deletedAt?: true
    mfaFailedAttempts?: true
    mfaLastFailedAt?: true
    mfaLockedUntil?: true
    lastLoginAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type IdentifierAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Identifier to aggregate.
     */
    where?: IdentifierWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Identifiers to fetch.
     */
    orderBy?: IdentifierOrderByWithRelationInput | IdentifierOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: IdentifierWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Identifiers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Identifiers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Identifiers
    **/
    _count?: true | IdentifierCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: IdentifierAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: IdentifierSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: IdentifierMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: IdentifierMaxAggregateInputType
  }

  export type GetIdentifierAggregateType<T extends IdentifierAggregateArgs> = {
        [P in keyof T & keyof AggregateIdentifier]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateIdentifier[P]>
      : GetScalarType<T[P], AggregateIdentifier[P]>
  }




  export type IdentifierGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: IdentifierWhereInput
    orderBy?: IdentifierOrderByWithAggregationInput | IdentifierOrderByWithAggregationInput[]
    by: IdentifierScalarFieldEnum[] | IdentifierScalarFieldEnum
    having?: IdentifierScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: IdentifierCountAggregateInputType | true
    _avg?: IdentifierAvgAggregateInputType
    _sum?: IdentifierSumAggregateInputType
    _min?: IdentifierMinAggregateInputType
    _max?: IdentifierMaxAggregateInputType
  }

  export type IdentifierGroupByOutputType = {
    id: string
    name: string
    email: string
    password: string | null
    image: string | null
    role: $Enums.UserRole
    isVerified: boolean
    emailVerifiedAt: Date | null
    phoneNumber: string | null
    phoneVerifiedAt: Date | null
    accountStatus: $Enums.AuthAccountStatus
    passwordChangedAt: Date | null
    suspendedAt: Date | null
    suspensionReason: string | null
    blockedAt: Date | null
    blockedReason: string | null
    deletedAt: Date | null
    mfaFailedAttempts: number
    mfaLastFailedAt: Date | null
    mfaLockedUntil: Date | null
    lastLoginAt: Date | null
    createdAt: Date
    updatedAt: Date
    _count: IdentifierCountAggregateOutputType | null
    _avg: IdentifierAvgAggregateOutputType | null
    _sum: IdentifierSumAggregateOutputType | null
    _min: IdentifierMinAggregateOutputType | null
    _max: IdentifierMaxAggregateOutputType | null
  }

  type GetIdentifierGroupByPayload<T extends IdentifierGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<IdentifierGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof IdentifierGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], IdentifierGroupByOutputType[P]>
            : GetScalarType<T[P], IdentifierGroupByOutputType[P]>
        }
      >
    >


  export type IdentifierSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    image?: boolean
    role?: boolean
    isVerified?: boolean
    emailVerifiedAt?: boolean
    phoneNumber?: boolean
    phoneVerifiedAt?: boolean
    accountStatus?: boolean
    passwordChangedAt?: boolean
    suspendedAt?: boolean
    suspensionReason?: boolean
    blockedAt?: boolean
    blockedReason?: boolean
    deletedAt?: boolean
    mfaFailedAttempts?: boolean
    mfaLastFailedAt?: boolean
    mfaLockedUntil?: boolean
    lastLoginAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    signupRiskEvaluations?: boolean | Identifier$signupRiskEvaluationsArgs<ExtArgs>
    otpChallenges?: boolean | Identifier$otpChallengesArgs<ExtArgs>
    trustedDevices?: boolean | Identifier$trustedDevicesArgs<ExtArgs>
    sessions?: boolean | Identifier$sessionsArgs<ExtArgs>
    refreshTokens?: boolean | Identifier$refreshTokensArgs<ExtArgs>
    oauthIdentities?: boolean | Identifier$oauthIdentitiesArgs<ExtArgs>
    authAuditLogs?: boolean | Identifier$authAuditLogsArgs<ExtArgs>
    passwordResetTokens?: boolean | Identifier$passwordResetTokensArgs<ExtArgs>
    _count?: boolean | IdentifierCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["identifier"]>

  export type IdentifierSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    image?: boolean
    role?: boolean
    isVerified?: boolean
    emailVerifiedAt?: boolean
    phoneNumber?: boolean
    phoneVerifiedAt?: boolean
    accountStatus?: boolean
    passwordChangedAt?: boolean
    suspendedAt?: boolean
    suspensionReason?: boolean
    blockedAt?: boolean
    blockedReason?: boolean
    deletedAt?: boolean
    mfaFailedAttempts?: boolean
    mfaLastFailedAt?: boolean
    mfaLockedUntil?: boolean
    lastLoginAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["identifier"]>

  export type IdentifierSelectScalar = {
    id?: boolean
    name?: boolean
    email?: boolean
    password?: boolean
    image?: boolean
    role?: boolean
    isVerified?: boolean
    emailVerifiedAt?: boolean
    phoneNumber?: boolean
    phoneVerifiedAt?: boolean
    accountStatus?: boolean
    passwordChangedAt?: boolean
    suspendedAt?: boolean
    suspensionReason?: boolean
    blockedAt?: boolean
    blockedReason?: boolean
    deletedAt?: boolean
    mfaFailedAttempts?: boolean
    mfaLastFailedAt?: boolean
    mfaLockedUntil?: boolean
    lastLoginAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type IdentifierInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    signupRiskEvaluations?: boolean | Identifier$signupRiskEvaluationsArgs<ExtArgs>
    otpChallenges?: boolean | Identifier$otpChallengesArgs<ExtArgs>
    trustedDevices?: boolean | Identifier$trustedDevicesArgs<ExtArgs>
    sessions?: boolean | Identifier$sessionsArgs<ExtArgs>
    refreshTokens?: boolean | Identifier$refreshTokensArgs<ExtArgs>
    oauthIdentities?: boolean | Identifier$oauthIdentitiesArgs<ExtArgs>
    authAuditLogs?: boolean | Identifier$authAuditLogsArgs<ExtArgs>
    passwordResetTokens?: boolean | Identifier$passwordResetTokensArgs<ExtArgs>
    _count?: boolean | IdentifierCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type IdentifierIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $IdentifierPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Identifier"
    objects: {
      signupRiskEvaluations: Prisma.$SignupRiskEvaluationPayload<ExtArgs>[]
      otpChallenges: Prisma.$OtpChallengePayload<ExtArgs>[]
      trustedDevices: Prisma.$TrustedDevicePayload<ExtArgs>[]
      sessions: Prisma.$UserSessionPayload<ExtArgs>[]
      refreshTokens: Prisma.$RefreshTokenPayload<ExtArgs>[]
      oauthIdentities: Prisma.$OauthIdentityPayload<ExtArgs>[]
      authAuditLogs: Prisma.$AuthAuditLogPayload<ExtArgs>[]
      passwordResetTokens: Prisma.$PasswordResetTokenPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      name: string
      email: string
      password: string | null
      image: string | null
      role: $Enums.UserRole
      isVerified: boolean
      emailVerifiedAt: Date | null
      phoneNumber: string | null
      phoneVerifiedAt: Date | null
      accountStatus: $Enums.AuthAccountStatus
      passwordChangedAt: Date | null
      suspendedAt: Date | null
      suspensionReason: string | null
      blockedAt: Date | null
      blockedReason: string | null
      deletedAt: Date | null
      mfaFailedAttempts: number
      mfaLastFailedAt: Date | null
      mfaLockedUntil: Date | null
      lastLoginAt: Date | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["identifier"]>
    composites: {}
  }

  type IdentifierGetPayload<S extends boolean | null | undefined | IdentifierDefaultArgs> = $Result.GetResult<Prisma.$IdentifierPayload, S>

  type IdentifierCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<IdentifierFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: IdentifierCountAggregateInputType | true
    }

  export interface IdentifierDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Identifier'], meta: { name: 'Identifier' } }
    /**
     * Find zero or one Identifier that matches the filter.
     * @param {IdentifierFindUniqueArgs} args - Arguments to find a Identifier
     * @example
     * // Get one Identifier
     * const identifier = await prisma.identifier.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends IdentifierFindUniqueArgs>(args: SelectSubset<T, IdentifierFindUniqueArgs<ExtArgs>>): Prisma__IdentifierClient<$Result.GetResult<Prisma.$IdentifierPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Identifier that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {IdentifierFindUniqueOrThrowArgs} args - Arguments to find a Identifier
     * @example
     * // Get one Identifier
     * const identifier = await prisma.identifier.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends IdentifierFindUniqueOrThrowArgs>(args: SelectSubset<T, IdentifierFindUniqueOrThrowArgs<ExtArgs>>): Prisma__IdentifierClient<$Result.GetResult<Prisma.$IdentifierPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Identifier that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IdentifierFindFirstArgs} args - Arguments to find a Identifier
     * @example
     * // Get one Identifier
     * const identifier = await prisma.identifier.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends IdentifierFindFirstArgs>(args?: SelectSubset<T, IdentifierFindFirstArgs<ExtArgs>>): Prisma__IdentifierClient<$Result.GetResult<Prisma.$IdentifierPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Identifier that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IdentifierFindFirstOrThrowArgs} args - Arguments to find a Identifier
     * @example
     * // Get one Identifier
     * const identifier = await prisma.identifier.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends IdentifierFindFirstOrThrowArgs>(args?: SelectSubset<T, IdentifierFindFirstOrThrowArgs<ExtArgs>>): Prisma__IdentifierClient<$Result.GetResult<Prisma.$IdentifierPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Identifiers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IdentifierFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Identifiers
     * const identifiers = await prisma.identifier.findMany()
     * 
     * // Get first 10 Identifiers
     * const identifiers = await prisma.identifier.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const identifierWithIdOnly = await prisma.identifier.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends IdentifierFindManyArgs>(args?: SelectSubset<T, IdentifierFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IdentifierPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Identifier.
     * @param {IdentifierCreateArgs} args - Arguments to create a Identifier.
     * @example
     * // Create one Identifier
     * const Identifier = await prisma.identifier.create({
     *   data: {
     *     // ... data to create a Identifier
     *   }
     * })
     * 
     */
    create<T extends IdentifierCreateArgs>(args: SelectSubset<T, IdentifierCreateArgs<ExtArgs>>): Prisma__IdentifierClient<$Result.GetResult<Prisma.$IdentifierPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Identifiers.
     * @param {IdentifierCreateManyArgs} args - Arguments to create many Identifiers.
     * @example
     * // Create many Identifiers
     * const identifier = await prisma.identifier.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends IdentifierCreateManyArgs>(args?: SelectSubset<T, IdentifierCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Identifiers and returns the data saved in the database.
     * @param {IdentifierCreateManyAndReturnArgs} args - Arguments to create many Identifiers.
     * @example
     * // Create many Identifiers
     * const identifier = await prisma.identifier.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Identifiers and only return the `id`
     * const identifierWithIdOnly = await prisma.identifier.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends IdentifierCreateManyAndReturnArgs>(args?: SelectSubset<T, IdentifierCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$IdentifierPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Identifier.
     * @param {IdentifierDeleteArgs} args - Arguments to delete one Identifier.
     * @example
     * // Delete one Identifier
     * const Identifier = await prisma.identifier.delete({
     *   where: {
     *     // ... filter to delete one Identifier
     *   }
     * })
     * 
     */
    delete<T extends IdentifierDeleteArgs>(args: SelectSubset<T, IdentifierDeleteArgs<ExtArgs>>): Prisma__IdentifierClient<$Result.GetResult<Prisma.$IdentifierPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Identifier.
     * @param {IdentifierUpdateArgs} args - Arguments to update one Identifier.
     * @example
     * // Update one Identifier
     * const identifier = await prisma.identifier.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends IdentifierUpdateArgs>(args: SelectSubset<T, IdentifierUpdateArgs<ExtArgs>>): Prisma__IdentifierClient<$Result.GetResult<Prisma.$IdentifierPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Identifiers.
     * @param {IdentifierDeleteManyArgs} args - Arguments to filter Identifiers to delete.
     * @example
     * // Delete a few Identifiers
     * const { count } = await prisma.identifier.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends IdentifierDeleteManyArgs>(args?: SelectSubset<T, IdentifierDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Identifiers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IdentifierUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Identifiers
     * const identifier = await prisma.identifier.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends IdentifierUpdateManyArgs>(args: SelectSubset<T, IdentifierUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Identifier.
     * @param {IdentifierUpsertArgs} args - Arguments to update or create a Identifier.
     * @example
     * // Update or create a Identifier
     * const identifier = await prisma.identifier.upsert({
     *   create: {
     *     // ... data to create a Identifier
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Identifier we want to update
     *   }
     * })
     */
    upsert<T extends IdentifierUpsertArgs>(args: SelectSubset<T, IdentifierUpsertArgs<ExtArgs>>): Prisma__IdentifierClient<$Result.GetResult<Prisma.$IdentifierPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Identifiers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IdentifierCountArgs} args - Arguments to filter Identifiers to count.
     * @example
     * // Count the number of Identifiers
     * const count = await prisma.identifier.count({
     *   where: {
     *     // ... the filter for the Identifiers we want to count
     *   }
     * })
    **/
    count<T extends IdentifierCountArgs>(
      args?: Subset<T, IdentifierCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], IdentifierCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Identifier.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IdentifierAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends IdentifierAggregateArgs>(args: Subset<T, IdentifierAggregateArgs>): Prisma.PrismaPromise<GetIdentifierAggregateType<T>>

    /**
     * Group by Identifier.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {IdentifierGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends IdentifierGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: IdentifierGroupByArgs['orderBy'] }
        : { orderBy?: IdentifierGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, IdentifierGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetIdentifierGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Identifier model
   */
  readonly fields: IdentifierFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Identifier.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__IdentifierClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    signupRiskEvaluations<T extends Identifier$signupRiskEvaluationsArgs<ExtArgs> = {}>(args?: Subset<T, Identifier$signupRiskEvaluationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SignupRiskEvaluationPayload<ExtArgs>, T, "findMany"> | Null>
    otpChallenges<T extends Identifier$otpChallengesArgs<ExtArgs> = {}>(args?: Subset<T, Identifier$otpChallengesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OtpChallengePayload<ExtArgs>, T, "findMany"> | Null>
    trustedDevices<T extends Identifier$trustedDevicesArgs<ExtArgs> = {}>(args?: Subset<T, Identifier$trustedDevicesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TrustedDevicePayload<ExtArgs>, T, "findMany"> | Null>
    sessions<T extends Identifier$sessionsArgs<ExtArgs> = {}>(args?: Subset<T, Identifier$sessionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "findMany"> | Null>
    refreshTokens<T extends Identifier$refreshTokensArgs<ExtArgs> = {}>(args?: Subset<T, Identifier$refreshTokensArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findMany"> | Null>
    oauthIdentities<T extends Identifier$oauthIdentitiesArgs<ExtArgs> = {}>(args?: Subset<T, Identifier$oauthIdentitiesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OauthIdentityPayload<ExtArgs>, T, "findMany"> | Null>
    authAuditLogs<T extends Identifier$authAuditLogsArgs<ExtArgs> = {}>(args?: Subset<T, Identifier$authAuditLogsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuthAuditLogPayload<ExtArgs>, T, "findMany"> | Null>
    passwordResetTokens<T extends Identifier$passwordResetTokensArgs<ExtArgs> = {}>(args?: Subset<T, Identifier$passwordResetTokensArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Identifier model
   */ 
  interface IdentifierFieldRefs {
    readonly id: FieldRef<"Identifier", 'String'>
    readonly name: FieldRef<"Identifier", 'String'>
    readonly email: FieldRef<"Identifier", 'String'>
    readonly password: FieldRef<"Identifier", 'String'>
    readonly image: FieldRef<"Identifier", 'String'>
    readonly role: FieldRef<"Identifier", 'UserRole'>
    readonly isVerified: FieldRef<"Identifier", 'Boolean'>
    readonly emailVerifiedAt: FieldRef<"Identifier", 'DateTime'>
    readonly phoneNumber: FieldRef<"Identifier", 'String'>
    readonly phoneVerifiedAt: FieldRef<"Identifier", 'DateTime'>
    readonly accountStatus: FieldRef<"Identifier", 'AuthAccountStatus'>
    readonly passwordChangedAt: FieldRef<"Identifier", 'DateTime'>
    readonly suspendedAt: FieldRef<"Identifier", 'DateTime'>
    readonly suspensionReason: FieldRef<"Identifier", 'String'>
    readonly blockedAt: FieldRef<"Identifier", 'DateTime'>
    readonly blockedReason: FieldRef<"Identifier", 'String'>
    readonly deletedAt: FieldRef<"Identifier", 'DateTime'>
    readonly mfaFailedAttempts: FieldRef<"Identifier", 'Int'>
    readonly mfaLastFailedAt: FieldRef<"Identifier", 'DateTime'>
    readonly mfaLockedUntil: FieldRef<"Identifier", 'DateTime'>
    readonly lastLoginAt: FieldRef<"Identifier", 'DateTime'>
    readonly createdAt: FieldRef<"Identifier", 'DateTime'>
    readonly updatedAt: FieldRef<"Identifier", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Identifier findUnique
   */
  export type IdentifierFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identifier
     */
    select?: IdentifierSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentifierInclude<ExtArgs> | null
    /**
     * Filter, which Identifier to fetch.
     */
    where: IdentifierWhereUniqueInput
  }

  /**
   * Identifier findUniqueOrThrow
   */
  export type IdentifierFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identifier
     */
    select?: IdentifierSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentifierInclude<ExtArgs> | null
    /**
     * Filter, which Identifier to fetch.
     */
    where: IdentifierWhereUniqueInput
  }

  /**
   * Identifier findFirst
   */
  export type IdentifierFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identifier
     */
    select?: IdentifierSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentifierInclude<ExtArgs> | null
    /**
     * Filter, which Identifier to fetch.
     */
    where?: IdentifierWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Identifiers to fetch.
     */
    orderBy?: IdentifierOrderByWithRelationInput | IdentifierOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Identifiers.
     */
    cursor?: IdentifierWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Identifiers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Identifiers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Identifiers.
     */
    distinct?: IdentifierScalarFieldEnum | IdentifierScalarFieldEnum[]
  }

  /**
   * Identifier findFirstOrThrow
   */
  export type IdentifierFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identifier
     */
    select?: IdentifierSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentifierInclude<ExtArgs> | null
    /**
     * Filter, which Identifier to fetch.
     */
    where?: IdentifierWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Identifiers to fetch.
     */
    orderBy?: IdentifierOrderByWithRelationInput | IdentifierOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Identifiers.
     */
    cursor?: IdentifierWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Identifiers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Identifiers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Identifiers.
     */
    distinct?: IdentifierScalarFieldEnum | IdentifierScalarFieldEnum[]
  }

  /**
   * Identifier findMany
   */
  export type IdentifierFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identifier
     */
    select?: IdentifierSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentifierInclude<ExtArgs> | null
    /**
     * Filter, which Identifiers to fetch.
     */
    where?: IdentifierWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Identifiers to fetch.
     */
    orderBy?: IdentifierOrderByWithRelationInput | IdentifierOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Identifiers.
     */
    cursor?: IdentifierWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Identifiers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Identifiers.
     */
    skip?: number
    distinct?: IdentifierScalarFieldEnum | IdentifierScalarFieldEnum[]
  }

  /**
   * Identifier create
   */
  export type IdentifierCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identifier
     */
    select?: IdentifierSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentifierInclude<ExtArgs> | null
    /**
     * The data needed to create a Identifier.
     */
    data: XOR<IdentifierCreateInput, IdentifierUncheckedCreateInput>
  }

  /**
   * Identifier createMany
   */
  export type IdentifierCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Identifiers.
     */
    data: IdentifierCreateManyInput | IdentifierCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Identifier createManyAndReturn
   */
  export type IdentifierCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identifier
     */
    select?: IdentifierSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Identifiers.
     */
    data: IdentifierCreateManyInput | IdentifierCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Identifier update
   */
  export type IdentifierUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identifier
     */
    select?: IdentifierSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentifierInclude<ExtArgs> | null
    /**
     * The data needed to update a Identifier.
     */
    data: XOR<IdentifierUpdateInput, IdentifierUncheckedUpdateInput>
    /**
     * Choose, which Identifier to update.
     */
    where: IdentifierWhereUniqueInput
  }

  /**
   * Identifier updateMany
   */
  export type IdentifierUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Identifiers.
     */
    data: XOR<IdentifierUpdateManyMutationInput, IdentifierUncheckedUpdateManyInput>
    /**
     * Filter which Identifiers to update
     */
    where?: IdentifierWhereInput
  }

  /**
   * Identifier upsert
   */
  export type IdentifierUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identifier
     */
    select?: IdentifierSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentifierInclude<ExtArgs> | null
    /**
     * The filter to search for the Identifier to update in case it exists.
     */
    where: IdentifierWhereUniqueInput
    /**
     * In case the Identifier found by the `where` argument doesn't exist, create a new Identifier with this data.
     */
    create: XOR<IdentifierCreateInput, IdentifierUncheckedCreateInput>
    /**
     * In case the Identifier was found with the provided `where` argument, update it with this data.
     */
    update: XOR<IdentifierUpdateInput, IdentifierUncheckedUpdateInput>
  }

  /**
   * Identifier delete
   */
  export type IdentifierDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identifier
     */
    select?: IdentifierSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentifierInclude<ExtArgs> | null
    /**
     * Filter which Identifier to delete.
     */
    where: IdentifierWhereUniqueInput
  }

  /**
   * Identifier deleteMany
   */
  export type IdentifierDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Identifiers to delete
     */
    where?: IdentifierWhereInput
  }

  /**
   * Identifier.signupRiskEvaluations
   */
  export type Identifier$signupRiskEvaluationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SignupRiskEvaluation
     */
    select?: SignupRiskEvaluationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignupRiskEvaluationInclude<ExtArgs> | null
    where?: SignupRiskEvaluationWhereInput
    orderBy?: SignupRiskEvaluationOrderByWithRelationInput | SignupRiskEvaluationOrderByWithRelationInput[]
    cursor?: SignupRiskEvaluationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SignupRiskEvaluationScalarFieldEnum | SignupRiskEvaluationScalarFieldEnum[]
  }

  /**
   * Identifier.otpChallenges
   */
  export type Identifier$otpChallengesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpChallenge
     */
    select?: OtpChallengeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OtpChallengeInclude<ExtArgs> | null
    where?: OtpChallengeWhereInput
    orderBy?: OtpChallengeOrderByWithRelationInput | OtpChallengeOrderByWithRelationInput[]
    cursor?: OtpChallengeWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OtpChallengeScalarFieldEnum | OtpChallengeScalarFieldEnum[]
  }

  /**
   * Identifier.trustedDevices
   */
  export type Identifier$trustedDevicesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrustedDevice
     */
    select?: TrustedDeviceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TrustedDeviceInclude<ExtArgs> | null
    where?: TrustedDeviceWhereInput
    orderBy?: TrustedDeviceOrderByWithRelationInput | TrustedDeviceOrderByWithRelationInput[]
    cursor?: TrustedDeviceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: TrustedDeviceScalarFieldEnum | TrustedDeviceScalarFieldEnum[]
  }

  /**
   * Identifier.sessions
   */
  export type Identifier$sessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserSession
     */
    select?: UserSessionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserSessionInclude<ExtArgs> | null
    where?: UserSessionWhereInput
    orderBy?: UserSessionOrderByWithRelationInput | UserSessionOrderByWithRelationInput[]
    cursor?: UserSessionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserSessionScalarFieldEnum | UserSessionScalarFieldEnum[]
  }

  /**
   * Identifier.refreshTokens
   */
  export type Identifier$refreshTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    where?: RefreshTokenWhereInput
    orderBy?: RefreshTokenOrderByWithRelationInput | RefreshTokenOrderByWithRelationInput[]
    cursor?: RefreshTokenWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RefreshTokenScalarFieldEnum | RefreshTokenScalarFieldEnum[]
  }

  /**
   * Identifier.oauthIdentities
   */
  export type Identifier$oauthIdentitiesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthIdentity
     */
    select?: OauthIdentitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthIdentityInclude<ExtArgs> | null
    where?: OauthIdentityWhereInput
    orderBy?: OauthIdentityOrderByWithRelationInput | OauthIdentityOrderByWithRelationInput[]
    cursor?: OauthIdentityWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OauthIdentityScalarFieldEnum | OauthIdentityScalarFieldEnum[]
  }

  /**
   * Identifier.authAuditLogs
   */
  export type Identifier$authAuditLogsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthAuditLog
     */
    select?: AuthAuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuthAuditLogInclude<ExtArgs> | null
    where?: AuthAuditLogWhereInput
    orderBy?: AuthAuditLogOrderByWithRelationInput | AuthAuditLogOrderByWithRelationInput[]
    cursor?: AuthAuditLogWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AuthAuditLogScalarFieldEnum | AuthAuditLogScalarFieldEnum[]
  }

  /**
   * Identifier.passwordResetTokens
   */
  export type Identifier$passwordResetTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    where?: PasswordResetTokenWhereInput
    orderBy?: PasswordResetTokenOrderByWithRelationInput | PasswordResetTokenOrderByWithRelationInput[]
    cursor?: PasswordResetTokenWhereUniqueInput
    take?: number
    skip?: number
    distinct?: PasswordResetTokenScalarFieldEnum | PasswordResetTokenScalarFieldEnum[]
  }

  /**
   * Identifier without action
   */
  export type IdentifierDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identifier
     */
    select?: IdentifierSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentifierInclude<ExtArgs> | null
  }


  /**
   * Model SignupRiskEvaluation
   */

  export type AggregateSignupRiskEvaluation = {
    _count: SignupRiskEvaluationCountAggregateOutputType | null
    _avg: SignupRiskEvaluationAvgAggregateOutputType | null
    _sum: SignupRiskEvaluationSumAggregateOutputType | null
    _min: SignupRiskEvaluationMinAggregateOutputType | null
    _max: SignupRiskEvaluationMaxAggregateOutputType | null
  }

  export type SignupRiskEvaluationAvgAggregateOutputType = {
    wafBotScore: number | null
    connectionConcurrency: number | null
    totalRiskScore: number | null
  }

  export type SignupRiskEvaluationSumAggregateOutputType = {
    wafBotScore: number | null
    connectionConcurrency: number | null
    totalRiskScore: number | null
  }

  export type SignupRiskEvaluationMinAggregateOutputType = {
    id: string | null
    userId: string | null
    emailNormalized: string | null
    flowIntent: $Enums.AuthFlowIntent | null
    edgeRequestId: string | null
    wafBotScore: number | null
    wafIpReputation: string | null
    wafSecurityAction: $Enums.WafSecurityAction | null
    wafChallengeType: $Enums.WafChallengeType | null
    wafChallengeStatus: $Enums.WafChallengeStatus | null
    wafRateLimitTriggered: boolean | null
    nginxRequestId: string | null
    clientIp: string | null
    peerIp: string | null
    requestMethod: string | null
    requestUri: string | null
    connectionConcurrency: number | null
    connectionLimitStatus: $Enums.NginxLimitStatus | null
    localRateLimitOutcome: $Enums.NginxLimitStatus | null
    gatewayRequestId: string | null
    gatewayRateLimitStatus: $Enums.GatewayDecisionStatus | null
    gatewayPolicyStatus: $Enums.GatewayPolicyStatus | null
    upstreamService: string | null
    deviceFingerprintHash: string | null
    userAgent: string | null
    coarseLocation: string | null
    isDisposableEmail: boolean | null
    isRateOrSubnetSurge: boolean | null
    totalRiskScore: number | null
    decision: $Enums.RiskDecision | null
    riskOtpChallengeId: string | null
    riskOtpPassed: boolean | null
    createdAt: Date | null
  }

  export type SignupRiskEvaluationMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    emailNormalized: string | null
    flowIntent: $Enums.AuthFlowIntent | null
    edgeRequestId: string | null
    wafBotScore: number | null
    wafIpReputation: string | null
    wafSecurityAction: $Enums.WafSecurityAction | null
    wafChallengeType: $Enums.WafChallengeType | null
    wafChallengeStatus: $Enums.WafChallengeStatus | null
    wafRateLimitTriggered: boolean | null
    nginxRequestId: string | null
    clientIp: string | null
    peerIp: string | null
    requestMethod: string | null
    requestUri: string | null
    connectionConcurrency: number | null
    connectionLimitStatus: $Enums.NginxLimitStatus | null
    localRateLimitOutcome: $Enums.NginxLimitStatus | null
    gatewayRequestId: string | null
    gatewayRateLimitStatus: $Enums.GatewayDecisionStatus | null
    gatewayPolicyStatus: $Enums.GatewayPolicyStatus | null
    upstreamService: string | null
    deviceFingerprintHash: string | null
    userAgent: string | null
    coarseLocation: string | null
    isDisposableEmail: boolean | null
    isRateOrSubnetSurge: boolean | null
    totalRiskScore: number | null
    decision: $Enums.RiskDecision | null
    riskOtpChallengeId: string | null
    riskOtpPassed: boolean | null
    createdAt: Date | null
  }

  export type SignupRiskEvaluationCountAggregateOutputType = {
    id: number
    userId: number
    emailNormalized: number
    flowIntent: number
    edgeRequestId: number
    wafBotScore: number
    wafBotSignals: number
    wafIpReputation: number
    wafSecurityAction: number
    wafChallengeType: number
    wafChallengeStatus: number
    wafRateLimitTriggered: number
    nginxRequestId: number
    clientIp: number
    peerIp: number
    requestMethod: number
    requestUri: number
    connectionConcurrency: number
    connectionLimitStatus: number
    localRateLimitOutcome: number
    gatewayRequestId: number
    gatewayRateLimitStatus: number
    gatewayPolicyStatus: number
    upstreamService: number
    deviceFingerprintHash: number
    userAgent: number
    coarseLocation: number
    isDisposableEmail: number
    isRateOrSubnetSurge: number
    totalRiskScore: number
    decision: number
    riskOtpChallengeId: number
    riskOtpPassed: number
    createdAt: number
    _all: number
  }


  export type SignupRiskEvaluationAvgAggregateInputType = {
    wafBotScore?: true
    connectionConcurrency?: true
    totalRiskScore?: true
  }

  export type SignupRiskEvaluationSumAggregateInputType = {
    wafBotScore?: true
    connectionConcurrency?: true
    totalRiskScore?: true
  }

  export type SignupRiskEvaluationMinAggregateInputType = {
    id?: true
    userId?: true
    emailNormalized?: true
    flowIntent?: true
    edgeRequestId?: true
    wafBotScore?: true
    wafIpReputation?: true
    wafSecurityAction?: true
    wafChallengeType?: true
    wafChallengeStatus?: true
    wafRateLimitTriggered?: true
    nginxRequestId?: true
    clientIp?: true
    peerIp?: true
    requestMethod?: true
    requestUri?: true
    connectionConcurrency?: true
    connectionLimitStatus?: true
    localRateLimitOutcome?: true
    gatewayRequestId?: true
    gatewayRateLimitStatus?: true
    gatewayPolicyStatus?: true
    upstreamService?: true
    deviceFingerprintHash?: true
    userAgent?: true
    coarseLocation?: true
    isDisposableEmail?: true
    isRateOrSubnetSurge?: true
    totalRiskScore?: true
    decision?: true
    riskOtpChallengeId?: true
    riskOtpPassed?: true
    createdAt?: true
  }

  export type SignupRiskEvaluationMaxAggregateInputType = {
    id?: true
    userId?: true
    emailNormalized?: true
    flowIntent?: true
    edgeRequestId?: true
    wafBotScore?: true
    wafIpReputation?: true
    wafSecurityAction?: true
    wafChallengeType?: true
    wafChallengeStatus?: true
    wafRateLimitTriggered?: true
    nginxRequestId?: true
    clientIp?: true
    peerIp?: true
    requestMethod?: true
    requestUri?: true
    connectionConcurrency?: true
    connectionLimitStatus?: true
    localRateLimitOutcome?: true
    gatewayRequestId?: true
    gatewayRateLimitStatus?: true
    gatewayPolicyStatus?: true
    upstreamService?: true
    deviceFingerprintHash?: true
    userAgent?: true
    coarseLocation?: true
    isDisposableEmail?: true
    isRateOrSubnetSurge?: true
    totalRiskScore?: true
    decision?: true
    riskOtpChallengeId?: true
    riskOtpPassed?: true
    createdAt?: true
  }

  export type SignupRiskEvaluationCountAggregateInputType = {
    id?: true
    userId?: true
    emailNormalized?: true
    flowIntent?: true
    edgeRequestId?: true
    wafBotScore?: true
    wafBotSignals?: true
    wafIpReputation?: true
    wafSecurityAction?: true
    wafChallengeType?: true
    wafChallengeStatus?: true
    wafRateLimitTriggered?: true
    nginxRequestId?: true
    clientIp?: true
    peerIp?: true
    requestMethod?: true
    requestUri?: true
    connectionConcurrency?: true
    connectionLimitStatus?: true
    localRateLimitOutcome?: true
    gatewayRequestId?: true
    gatewayRateLimitStatus?: true
    gatewayPolicyStatus?: true
    upstreamService?: true
    deviceFingerprintHash?: true
    userAgent?: true
    coarseLocation?: true
    isDisposableEmail?: true
    isRateOrSubnetSurge?: true
    totalRiskScore?: true
    decision?: true
    riskOtpChallengeId?: true
    riskOtpPassed?: true
    createdAt?: true
    _all?: true
  }

  export type SignupRiskEvaluationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SignupRiskEvaluation to aggregate.
     */
    where?: SignupRiskEvaluationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SignupRiskEvaluations to fetch.
     */
    orderBy?: SignupRiskEvaluationOrderByWithRelationInput | SignupRiskEvaluationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SignupRiskEvaluationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SignupRiskEvaluations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SignupRiskEvaluations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SignupRiskEvaluations
    **/
    _count?: true | SignupRiskEvaluationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SignupRiskEvaluationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SignupRiskEvaluationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SignupRiskEvaluationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SignupRiskEvaluationMaxAggregateInputType
  }

  export type GetSignupRiskEvaluationAggregateType<T extends SignupRiskEvaluationAggregateArgs> = {
        [P in keyof T & keyof AggregateSignupRiskEvaluation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSignupRiskEvaluation[P]>
      : GetScalarType<T[P], AggregateSignupRiskEvaluation[P]>
  }




  export type SignupRiskEvaluationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SignupRiskEvaluationWhereInput
    orderBy?: SignupRiskEvaluationOrderByWithAggregationInput | SignupRiskEvaluationOrderByWithAggregationInput[]
    by: SignupRiskEvaluationScalarFieldEnum[] | SignupRiskEvaluationScalarFieldEnum
    having?: SignupRiskEvaluationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SignupRiskEvaluationCountAggregateInputType | true
    _avg?: SignupRiskEvaluationAvgAggregateInputType
    _sum?: SignupRiskEvaluationSumAggregateInputType
    _min?: SignupRiskEvaluationMinAggregateInputType
    _max?: SignupRiskEvaluationMaxAggregateInputType
  }

  export type SignupRiskEvaluationGroupByOutputType = {
    id: string
    userId: string | null
    emailNormalized: string | null
    flowIntent: $Enums.AuthFlowIntent
    edgeRequestId: string
    wafBotScore: number | null
    wafBotSignals: string[]
    wafIpReputation: string | null
    wafSecurityAction: $Enums.WafSecurityAction
    wafChallengeType: $Enums.WafChallengeType | null
    wafChallengeStatus: $Enums.WafChallengeStatus
    wafRateLimitTriggered: boolean
    nginxRequestId: string
    clientIp: string
    peerIp: string
    requestMethod: string
    requestUri: string
    connectionConcurrency: number | null
    connectionLimitStatus: $Enums.NginxLimitStatus
    localRateLimitOutcome: $Enums.NginxLimitStatus
    gatewayRequestId: string
    gatewayRateLimitStatus: $Enums.GatewayDecisionStatus
    gatewayPolicyStatus: $Enums.GatewayPolicyStatus
    upstreamService: string
    deviceFingerprintHash: string
    userAgent: string
    coarseLocation: string | null
    isDisposableEmail: boolean
    isRateOrSubnetSurge: boolean
    totalRiskScore: number
    decision: $Enums.RiskDecision
    riskOtpChallengeId: string | null
    riskOtpPassed: boolean | null
    createdAt: Date
    _count: SignupRiskEvaluationCountAggregateOutputType | null
    _avg: SignupRiskEvaluationAvgAggregateOutputType | null
    _sum: SignupRiskEvaluationSumAggregateOutputType | null
    _min: SignupRiskEvaluationMinAggregateOutputType | null
    _max: SignupRiskEvaluationMaxAggregateOutputType | null
  }

  type GetSignupRiskEvaluationGroupByPayload<T extends SignupRiskEvaluationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SignupRiskEvaluationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SignupRiskEvaluationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SignupRiskEvaluationGroupByOutputType[P]>
            : GetScalarType<T[P], SignupRiskEvaluationGroupByOutputType[P]>
        }
      >
    >


  export type SignupRiskEvaluationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    emailNormalized?: boolean
    flowIntent?: boolean
    edgeRequestId?: boolean
    wafBotScore?: boolean
    wafBotSignals?: boolean
    wafIpReputation?: boolean
    wafSecurityAction?: boolean
    wafChallengeType?: boolean
    wafChallengeStatus?: boolean
    wafRateLimitTriggered?: boolean
    nginxRequestId?: boolean
    clientIp?: boolean
    peerIp?: boolean
    requestMethod?: boolean
    requestUri?: boolean
    connectionConcurrency?: boolean
    connectionLimitStatus?: boolean
    localRateLimitOutcome?: boolean
    gatewayRequestId?: boolean
    gatewayRateLimitStatus?: boolean
    gatewayPolicyStatus?: boolean
    upstreamService?: boolean
    deviceFingerprintHash?: boolean
    userAgent?: boolean
    coarseLocation?: boolean
    isDisposableEmail?: boolean
    isRateOrSubnetSurge?: boolean
    totalRiskScore?: boolean
    decision?: boolean
    riskOtpChallengeId?: boolean
    riskOtpPassed?: boolean
    createdAt?: boolean
    user?: boolean | SignupRiskEvaluation$userArgs<ExtArgs>
    riskOtpChallenge?: boolean | SignupRiskEvaluation$riskOtpChallengeArgs<ExtArgs>
    oauthPkceStates?: boolean | SignupRiskEvaluation$oauthPkceStatesArgs<ExtArgs>
    _count?: boolean | SignupRiskEvaluationCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["signupRiskEvaluation"]>

  export type SignupRiskEvaluationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    emailNormalized?: boolean
    flowIntent?: boolean
    edgeRequestId?: boolean
    wafBotScore?: boolean
    wafBotSignals?: boolean
    wafIpReputation?: boolean
    wafSecurityAction?: boolean
    wafChallengeType?: boolean
    wafChallengeStatus?: boolean
    wafRateLimitTriggered?: boolean
    nginxRequestId?: boolean
    clientIp?: boolean
    peerIp?: boolean
    requestMethod?: boolean
    requestUri?: boolean
    connectionConcurrency?: boolean
    connectionLimitStatus?: boolean
    localRateLimitOutcome?: boolean
    gatewayRequestId?: boolean
    gatewayRateLimitStatus?: boolean
    gatewayPolicyStatus?: boolean
    upstreamService?: boolean
    deviceFingerprintHash?: boolean
    userAgent?: boolean
    coarseLocation?: boolean
    isDisposableEmail?: boolean
    isRateOrSubnetSurge?: boolean
    totalRiskScore?: boolean
    decision?: boolean
    riskOtpChallengeId?: boolean
    riskOtpPassed?: boolean
    createdAt?: boolean
    user?: boolean | SignupRiskEvaluation$userArgs<ExtArgs>
    riskOtpChallenge?: boolean | SignupRiskEvaluation$riskOtpChallengeArgs<ExtArgs>
  }, ExtArgs["result"]["signupRiskEvaluation"]>

  export type SignupRiskEvaluationSelectScalar = {
    id?: boolean
    userId?: boolean
    emailNormalized?: boolean
    flowIntent?: boolean
    edgeRequestId?: boolean
    wafBotScore?: boolean
    wafBotSignals?: boolean
    wafIpReputation?: boolean
    wafSecurityAction?: boolean
    wafChallengeType?: boolean
    wafChallengeStatus?: boolean
    wafRateLimitTriggered?: boolean
    nginxRequestId?: boolean
    clientIp?: boolean
    peerIp?: boolean
    requestMethod?: boolean
    requestUri?: boolean
    connectionConcurrency?: boolean
    connectionLimitStatus?: boolean
    localRateLimitOutcome?: boolean
    gatewayRequestId?: boolean
    gatewayRateLimitStatus?: boolean
    gatewayPolicyStatus?: boolean
    upstreamService?: boolean
    deviceFingerprintHash?: boolean
    userAgent?: boolean
    coarseLocation?: boolean
    isDisposableEmail?: boolean
    isRateOrSubnetSurge?: boolean
    totalRiskScore?: boolean
    decision?: boolean
    riskOtpChallengeId?: boolean
    riskOtpPassed?: boolean
    createdAt?: boolean
  }

  export type SignupRiskEvaluationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | SignupRiskEvaluation$userArgs<ExtArgs>
    riskOtpChallenge?: boolean | SignupRiskEvaluation$riskOtpChallengeArgs<ExtArgs>
    oauthPkceStates?: boolean | SignupRiskEvaluation$oauthPkceStatesArgs<ExtArgs>
    _count?: boolean | SignupRiskEvaluationCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type SignupRiskEvaluationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | SignupRiskEvaluation$userArgs<ExtArgs>
    riskOtpChallenge?: boolean | SignupRiskEvaluation$riskOtpChallengeArgs<ExtArgs>
  }

  export type $SignupRiskEvaluationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SignupRiskEvaluation"
    objects: {
      user: Prisma.$IdentifierPayload<ExtArgs> | null
      riskOtpChallenge: Prisma.$OtpChallengePayload<ExtArgs> | null
      oauthPkceStates: Prisma.$OauthPkceStatePayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string | null
      emailNormalized: string | null
      flowIntent: $Enums.AuthFlowIntent
      edgeRequestId: string
      wafBotScore: number | null
      wafBotSignals: string[]
      wafIpReputation: string | null
      wafSecurityAction: $Enums.WafSecurityAction
      wafChallengeType: $Enums.WafChallengeType | null
      wafChallengeStatus: $Enums.WafChallengeStatus
      wafRateLimitTriggered: boolean
      nginxRequestId: string
      clientIp: string
      peerIp: string
      requestMethod: string
      requestUri: string
      connectionConcurrency: number | null
      connectionLimitStatus: $Enums.NginxLimitStatus
      localRateLimitOutcome: $Enums.NginxLimitStatus
      gatewayRequestId: string
      gatewayRateLimitStatus: $Enums.GatewayDecisionStatus
      gatewayPolicyStatus: $Enums.GatewayPolicyStatus
      upstreamService: string
      deviceFingerprintHash: string
      userAgent: string
      coarseLocation: string | null
      isDisposableEmail: boolean
      isRateOrSubnetSurge: boolean
      totalRiskScore: number
      decision: $Enums.RiskDecision
      riskOtpChallengeId: string | null
      riskOtpPassed: boolean | null
      createdAt: Date
    }, ExtArgs["result"]["signupRiskEvaluation"]>
    composites: {}
  }

  type SignupRiskEvaluationGetPayload<S extends boolean | null | undefined | SignupRiskEvaluationDefaultArgs> = $Result.GetResult<Prisma.$SignupRiskEvaluationPayload, S>

  type SignupRiskEvaluationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<SignupRiskEvaluationFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: SignupRiskEvaluationCountAggregateInputType | true
    }

  export interface SignupRiskEvaluationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SignupRiskEvaluation'], meta: { name: 'SignupRiskEvaluation' } }
    /**
     * Find zero or one SignupRiskEvaluation that matches the filter.
     * @param {SignupRiskEvaluationFindUniqueArgs} args - Arguments to find a SignupRiskEvaluation
     * @example
     * // Get one SignupRiskEvaluation
     * const signupRiskEvaluation = await prisma.signupRiskEvaluation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SignupRiskEvaluationFindUniqueArgs>(args: SelectSubset<T, SignupRiskEvaluationFindUniqueArgs<ExtArgs>>): Prisma__SignupRiskEvaluationClient<$Result.GetResult<Prisma.$SignupRiskEvaluationPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one SignupRiskEvaluation that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {SignupRiskEvaluationFindUniqueOrThrowArgs} args - Arguments to find a SignupRiskEvaluation
     * @example
     * // Get one SignupRiskEvaluation
     * const signupRiskEvaluation = await prisma.signupRiskEvaluation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SignupRiskEvaluationFindUniqueOrThrowArgs>(args: SelectSubset<T, SignupRiskEvaluationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SignupRiskEvaluationClient<$Result.GetResult<Prisma.$SignupRiskEvaluationPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first SignupRiskEvaluation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SignupRiskEvaluationFindFirstArgs} args - Arguments to find a SignupRiskEvaluation
     * @example
     * // Get one SignupRiskEvaluation
     * const signupRiskEvaluation = await prisma.signupRiskEvaluation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SignupRiskEvaluationFindFirstArgs>(args?: SelectSubset<T, SignupRiskEvaluationFindFirstArgs<ExtArgs>>): Prisma__SignupRiskEvaluationClient<$Result.GetResult<Prisma.$SignupRiskEvaluationPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first SignupRiskEvaluation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SignupRiskEvaluationFindFirstOrThrowArgs} args - Arguments to find a SignupRiskEvaluation
     * @example
     * // Get one SignupRiskEvaluation
     * const signupRiskEvaluation = await prisma.signupRiskEvaluation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SignupRiskEvaluationFindFirstOrThrowArgs>(args?: SelectSubset<T, SignupRiskEvaluationFindFirstOrThrowArgs<ExtArgs>>): Prisma__SignupRiskEvaluationClient<$Result.GetResult<Prisma.$SignupRiskEvaluationPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more SignupRiskEvaluations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SignupRiskEvaluationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SignupRiskEvaluations
     * const signupRiskEvaluations = await prisma.signupRiskEvaluation.findMany()
     * 
     * // Get first 10 SignupRiskEvaluations
     * const signupRiskEvaluations = await prisma.signupRiskEvaluation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const signupRiskEvaluationWithIdOnly = await prisma.signupRiskEvaluation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SignupRiskEvaluationFindManyArgs>(args?: SelectSubset<T, SignupRiskEvaluationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SignupRiskEvaluationPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a SignupRiskEvaluation.
     * @param {SignupRiskEvaluationCreateArgs} args - Arguments to create a SignupRiskEvaluation.
     * @example
     * // Create one SignupRiskEvaluation
     * const SignupRiskEvaluation = await prisma.signupRiskEvaluation.create({
     *   data: {
     *     // ... data to create a SignupRiskEvaluation
     *   }
     * })
     * 
     */
    create<T extends SignupRiskEvaluationCreateArgs>(args: SelectSubset<T, SignupRiskEvaluationCreateArgs<ExtArgs>>): Prisma__SignupRiskEvaluationClient<$Result.GetResult<Prisma.$SignupRiskEvaluationPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many SignupRiskEvaluations.
     * @param {SignupRiskEvaluationCreateManyArgs} args - Arguments to create many SignupRiskEvaluations.
     * @example
     * // Create many SignupRiskEvaluations
     * const signupRiskEvaluation = await prisma.signupRiskEvaluation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SignupRiskEvaluationCreateManyArgs>(args?: SelectSubset<T, SignupRiskEvaluationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SignupRiskEvaluations and returns the data saved in the database.
     * @param {SignupRiskEvaluationCreateManyAndReturnArgs} args - Arguments to create many SignupRiskEvaluations.
     * @example
     * // Create many SignupRiskEvaluations
     * const signupRiskEvaluation = await prisma.signupRiskEvaluation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SignupRiskEvaluations and only return the `id`
     * const signupRiskEvaluationWithIdOnly = await prisma.signupRiskEvaluation.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SignupRiskEvaluationCreateManyAndReturnArgs>(args?: SelectSubset<T, SignupRiskEvaluationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SignupRiskEvaluationPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a SignupRiskEvaluation.
     * @param {SignupRiskEvaluationDeleteArgs} args - Arguments to delete one SignupRiskEvaluation.
     * @example
     * // Delete one SignupRiskEvaluation
     * const SignupRiskEvaluation = await prisma.signupRiskEvaluation.delete({
     *   where: {
     *     // ... filter to delete one SignupRiskEvaluation
     *   }
     * })
     * 
     */
    delete<T extends SignupRiskEvaluationDeleteArgs>(args: SelectSubset<T, SignupRiskEvaluationDeleteArgs<ExtArgs>>): Prisma__SignupRiskEvaluationClient<$Result.GetResult<Prisma.$SignupRiskEvaluationPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one SignupRiskEvaluation.
     * @param {SignupRiskEvaluationUpdateArgs} args - Arguments to update one SignupRiskEvaluation.
     * @example
     * // Update one SignupRiskEvaluation
     * const signupRiskEvaluation = await prisma.signupRiskEvaluation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SignupRiskEvaluationUpdateArgs>(args: SelectSubset<T, SignupRiskEvaluationUpdateArgs<ExtArgs>>): Prisma__SignupRiskEvaluationClient<$Result.GetResult<Prisma.$SignupRiskEvaluationPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more SignupRiskEvaluations.
     * @param {SignupRiskEvaluationDeleteManyArgs} args - Arguments to filter SignupRiskEvaluations to delete.
     * @example
     * // Delete a few SignupRiskEvaluations
     * const { count } = await prisma.signupRiskEvaluation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SignupRiskEvaluationDeleteManyArgs>(args?: SelectSubset<T, SignupRiskEvaluationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SignupRiskEvaluations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SignupRiskEvaluationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SignupRiskEvaluations
     * const signupRiskEvaluation = await prisma.signupRiskEvaluation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SignupRiskEvaluationUpdateManyArgs>(args: SelectSubset<T, SignupRiskEvaluationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one SignupRiskEvaluation.
     * @param {SignupRiskEvaluationUpsertArgs} args - Arguments to update or create a SignupRiskEvaluation.
     * @example
     * // Update or create a SignupRiskEvaluation
     * const signupRiskEvaluation = await prisma.signupRiskEvaluation.upsert({
     *   create: {
     *     // ... data to create a SignupRiskEvaluation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SignupRiskEvaluation we want to update
     *   }
     * })
     */
    upsert<T extends SignupRiskEvaluationUpsertArgs>(args: SelectSubset<T, SignupRiskEvaluationUpsertArgs<ExtArgs>>): Prisma__SignupRiskEvaluationClient<$Result.GetResult<Prisma.$SignupRiskEvaluationPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of SignupRiskEvaluations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SignupRiskEvaluationCountArgs} args - Arguments to filter SignupRiskEvaluations to count.
     * @example
     * // Count the number of SignupRiskEvaluations
     * const count = await prisma.signupRiskEvaluation.count({
     *   where: {
     *     // ... the filter for the SignupRiskEvaluations we want to count
     *   }
     * })
    **/
    count<T extends SignupRiskEvaluationCountArgs>(
      args?: Subset<T, SignupRiskEvaluationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SignupRiskEvaluationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SignupRiskEvaluation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SignupRiskEvaluationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SignupRiskEvaluationAggregateArgs>(args: Subset<T, SignupRiskEvaluationAggregateArgs>): Prisma.PrismaPromise<GetSignupRiskEvaluationAggregateType<T>>

    /**
     * Group by SignupRiskEvaluation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SignupRiskEvaluationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SignupRiskEvaluationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SignupRiskEvaluationGroupByArgs['orderBy'] }
        : { orderBy?: SignupRiskEvaluationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SignupRiskEvaluationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSignupRiskEvaluationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SignupRiskEvaluation model
   */
  readonly fields: SignupRiskEvaluationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SignupRiskEvaluation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SignupRiskEvaluationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends SignupRiskEvaluation$userArgs<ExtArgs> = {}>(args?: Subset<T, SignupRiskEvaluation$userArgs<ExtArgs>>): Prisma__IdentifierClient<$Result.GetResult<Prisma.$IdentifierPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    riskOtpChallenge<T extends SignupRiskEvaluation$riskOtpChallengeArgs<ExtArgs> = {}>(args?: Subset<T, SignupRiskEvaluation$riskOtpChallengeArgs<ExtArgs>>): Prisma__OtpChallengeClient<$Result.GetResult<Prisma.$OtpChallengePayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    oauthPkceStates<T extends SignupRiskEvaluation$oauthPkceStatesArgs<ExtArgs> = {}>(args?: Subset<T, SignupRiskEvaluation$oauthPkceStatesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OauthPkceStatePayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SignupRiskEvaluation model
   */ 
  interface SignupRiskEvaluationFieldRefs {
    readonly id: FieldRef<"SignupRiskEvaluation", 'String'>
    readonly userId: FieldRef<"SignupRiskEvaluation", 'String'>
    readonly emailNormalized: FieldRef<"SignupRiskEvaluation", 'String'>
    readonly flowIntent: FieldRef<"SignupRiskEvaluation", 'AuthFlowIntent'>
    readonly edgeRequestId: FieldRef<"SignupRiskEvaluation", 'String'>
    readonly wafBotScore: FieldRef<"SignupRiskEvaluation", 'Int'>
    readonly wafBotSignals: FieldRef<"SignupRiskEvaluation", 'String[]'>
    readonly wafIpReputation: FieldRef<"SignupRiskEvaluation", 'String'>
    readonly wafSecurityAction: FieldRef<"SignupRiskEvaluation", 'WafSecurityAction'>
    readonly wafChallengeType: FieldRef<"SignupRiskEvaluation", 'WafChallengeType'>
    readonly wafChallengeStatus: FieldRef<"SignupRiskEvaluation", 'WafChallengeStatus'>
    readonly wafRateLimitTriggered: FieldRef<"SignupRiskEvaluation", 'Boolean'>
    readonly nginxRequestId: FieldRef<"SignupRiskEvaluation", 'String'>
    readonly clientIp: FieldRef<"SignupRiskEvaluation", 'String'>
    readonly peerIp: FieldRef<"SignupRiskEvaluation", 'String'>
    readonly requestMethod: FieldRef<"SignupRiskEvaluation", 'String'>
    readonly requestUri: FieldRef<"SignupRiskEvaluation", 'String'>
    readonly connectionConcurrency: FieldRef<"SignupRiskEvaluation", 'Int'>
    readonly connectionLimitStatus: FieldRef<"SignupRiskEvaluation", 'NginxLimitStatus'>
    readonly localRateLimitOutcome: FieldRef<"SignupRiskEvaluation", 'NginxLimitStatus'>
    readonly gatewayRequestId: FieldRef<"SignupRiskEvaluation", 'String'>
    readonly gatewayRateLimitStatus: FieldRef<"SignupRiskEvaluation", 'GatewayDecisionStatus'>
    readonly gatewayPolicyStatus: FieldRef<"SignupRiskEvaluation", 'GatewayPolicyStatus'>
    readonly upstreamService: FieldRef<"SignupRiskEvaluation", 'String'>
    readonly deviceFingerprintHash: FieldRef<"SignupRiskEvaluation", 'String'>
    readonly userAgent: FieldRef<"SignupRiskEvaluation", 'String'>
    readonly coarseLocation: FieldRef<"SignupRiskEvaluation", 'String'>
    readonly isDisposableEmail: FieldRef<"SignupRiskEvaluation", 'Boolean'>
    readonly isRateOrSubnetSurge: FieldRef<"SignupRiskEvaluation", 'Boolean'>
    readonly totalRiskScore: FieldRef<"SignupRiskEvaluation", 'Int'>
    readonly decision: FieldRef<"SignupRiskEvaluation", 'RiskDecision'>
    readonly riskOtpChallengeId: FieldRef<"SignupRiskEvaluation", 'String'>
    readonly riskOtpPassed: FieldRef<"SignupRiskEvaluation", 'Boolean'>
    readonly createdAt: FieldRef<"SignupRiskEvaluation", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SignupRiskEvaluation findUnique
   */
  export type SignupRiskEvaluationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SignupRiskEvaluation
     */
    select?: SignupRiskEvaluationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignupRiskEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which SignupRiskEvaluation to fetch.
     */
    where: SignupRiskEvaluationWhereUniqueInput
  }

  /**
   * SignupRiskEvaluation findUniqueOrThrow
   */
  export type SignupRiskEvaluationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SignupRiskEvaluation
     */
    select?: SignupRiskEvaluationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignupRiskEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which SignupRiskEvaluation to fetch.
     */
    where: SignupRiskEvaluationWhereUniqueInput
  }

  /**
   * SignupRiskEvaluation findFirst
   */
  export type SignupRiskEvaluationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SignupRiskEvaluation
     */
    select?: SignupRiskEvaluationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignupRiskEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which SignupRiskEvaluation to fetch.
     */
    where?: SignupRiskEvaluationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SignupRiskEvaluations to fetch.
     */
    orderBy?: SignupRiskEvaluationOrderByWithRelationInput | SignupRiskEvaluationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SignupRiskEvaluations.
     */
    cursor?: SignupRiskEvaluationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SignupRiskEvaluations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SignupRiskEvaluations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SignupRiskEvaluations.
     */
    distinct?: SignupRiskEvaluationScalarFieldEnum | SignupRiskEvaluationScalarFieldEnum[]
  }

  /**
   * SignupRiskEvaluation findFirstOrThrow
   */
  export type SignupRiskEvaluationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SignupRiskEvaluation
     */
    select?: SignupRiskEvaluationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignupRiskEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which SignupRiskEvaluation to fetch.
     */
    where?: SignupRiskEvaluationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SignupRiskEvaluations to fetch.
     */
    orderBy?: SignupRiskEvaluationOrderByWithRelationInput | SignupRiskEvaluationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SignupRiskEvaluations.
     */
    cursor?: SignupRiskEvaluationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SignupRiskEvaluations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SignupRiskEvaluations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SignupRiskEvaluations.
     */
    distinct?: SignupRiskEvaluationScalarFieldEnum | SignupRiskEvaluationScalarFieldEnum[]
  }

  /**
   * SignupRiskEvaluation findMany
   */
  export type SignupRiskEvaluationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SignupRiskEvaluation
     */
    select?: SignupRiskEvaluationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignupRiskEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which SignupRiskEvaluations to fetch.
     */
    where?: SignupRiskEvaluationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SignupRiskEvaluations to fetch.
     */
    orderBy?: SignupRiskEvaluationOrderByWithRelationInput | SignupRiskEvaluationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SignupRiskEvaluations.
     */
    cursor?: SignupRiskEvaluationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SignupRiskEvaluations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SignupRiskEvaluations.
     */
    skip?: number
    distinct?: SignupRiskEvaluationScalarFieldEnum | SignupRiskEvaluationScalarFieldEnum[]
  }

  /**
   * SignupRiskEvaluation create
   */
  export type SignupRiskEvaluationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SignupRiskEvaluation
     */
    select?: SignupRiskEvaluationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignupRiskEvaluationInclude<ExtArgs> | null
    /**
     * The data needed to create a SignupRiskEvaluation.
     */
    data: XOR<SignupRiskEvaluationCreateInput, SignupRiskEvaluationUncheckedCreateInput>
  }

  /**
   * SignupRiskEvaluation createMany
   */
  export type SignupRiskEvaluationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SignupRiskEvaluations.
     */
    data: SignupRiskEvaluationCreateManyInput | SignupRiskEvaluationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SignupRiskEvaluation createManyAndReturn
   */
  export type SignupRiskEvaluationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SignupRiskEvaluation
     */
    select?: SignupRiskEvaluationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many SignupRiskEvaluations.
     */
    data: SignupRiskEvaluationCreateManyInput | SignupRiskEvaluationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignupRiskEvaluationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SignupRiskEvaluation update
   */
  export type SignupRiskEvaluationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SignupRiskEvaluation
     */
    select?: SignupRiskEvaluationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignupRiskEvaluationInclude<ExtArgs> | null
    /**
     * The data needed to update a SignupRiskEvaluation.
     */
    data: XOR<SignupRiskEvaluationUpdateInput, SignupRiskEvaluationUncheckedUpdateInput>
    /**
     * Choose, which SignupRiskEvaluation to update.
     */
    where: SignupRiskEvaluationWhereUniqueInput
  }

  /**
   * SignupRiskEvaluation updateMany
   */
  export type SignupRiskEvaluationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SignupRiskEvaluations.
     */
    data: XOR<SignupRiskEvaluationUpdateManyMutationInput, SignupRiskEvaluationUncheckedUpdateManyInput>
    /**
     * Filter which SignupRiskEvaluations to update
     */
    where?: SignupRiskEvaluationWhereInput
  }

  /**
   * SignupRiskEvaluation upsert
   */
  export type SignupRiskEvaluationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SignupRiskEvaluation
     */
    select?: SignupRiskEvaluationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignupRiskEvaluationInclude<ExtArgs> | null
    /**
     * The filter to search for the SignupRiskEvaluation to update in case it exists.
     */
    where: SignupRiskEvaluationWhereUniqueInput
    /**
     * In case the SignupRiskEvaluation found by the `where` argument doesn't exist, create a new SignupRiskEvaluation with this data.
     */
    create: XOR<SignupRiskEvaluationCreateInput, SignupRiskEvaluationUncheckedCreateInput>
    /**
     * In case the SignupRiskEvaluation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SignupRiskEvaluationUpdateInput, SignupRiskEvaluationUncheckedUpdateInput>
  }

  /**
   * SignupRiskEvaluation delete
   */
  export type SignupRiskEvaluationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SignupRiskEvaluation
     */
    select?: SignupRiskEvaluationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignupRiskEvaluationInclude<ExtArgs> | null
    /**
     * Filter which SignupRiskEvaluation to delete.
     */
    where: SignupRiskEvaluationWhereUniqueInput
  }

  /**
   * SignupRiskEvaluation deleteMany
   */
  export type SignupRiskEvaluationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SignupRiskEvaluations to delete
     */
    where?: SignupRiskEvaluationWhereInput
  }

  /**
   * SignupRiskEvaluation.user
   */
  export type SignupRiskEvaluation$userArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identifier
     */
    select?: IdentifierSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentifierInclude<ExtArgs> | null
    where?: IdentifierWhereInput
  }

  /**
   * SignupRiskEvaluation.riskOtpChallenge
   */
  export type SignupRiskEvaluation$riskOtpChallengeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpChallenge
     */
    select?: OtpChallengeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OtpChallengeInclude<ExtArgs> | null
    where?: OtpChallengeWhereInput
  }

  /**
   * SignupRiskEvaluation.oauthPkceStates
   */
  export type SignupRiskEvaluation$oauthPkceStatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthPkceState
     */
    select?: OauthPkceStateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthPkceStateInclude<ExtArgs> | null
    where?: OauthPkceStateWhereInput
    orderBy?: OauthPkceStateOrderByWithRelationInput | OauthPkceStateOrderByWithRelationInput[]
    cursor?: OauthPkceStateWhereUniqueInput
    take?: number
    skip?: number
    distinct?: OauthPkceStateScalarFieldEnum | OauthPkceStateScalarFieldEnum[]
  }

  /**
   * SignupRiskEvaluation without action
   */
  export type SignupRiskEvaluationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SignupRiskEvaluation
     */
    select?: SignupRiskEvaluationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignupRiskEvaluationInclude<ExtArgs> | null
  }


  /**
   * Model OtpChallenge
   */

  export type AggregateOtpChallenge = {
    _count: OtpChallengeCountAggregateOutputType | null
    _avg: OtpChallengeAvgAggregateOutputType | null
    _sum: OtpChallengeSumAggregateOutputType | null
    _min: OtpChallengeMinAggregateOutputType | null
    _max: OtpChallengeMaxAggregateOutputType | null
  }

  export type OtpChallengeAvgAggregateOutputType = {
    attempts: number | null
    maxAttempts: number | null
  }

  export type OtpChallengeSumAggregateOutputType = {
    attempts: number | null
    maxAttempts: number | null
  }

  export type OtpChallengeMinAggregateOutputType = {
    id: string | null
    userId: string | null
    emailNormalized: string | null
    purpose: $Enums.OtpPurpose | null
    originatingFlow: $Enums.OtpOriginatingFlow | null
    originatingFlowIntent: $Enums.AuthFlowIntent | null
    otpHash: string | null
    attempts: number | null
    maxAttempts: number | null
    isLocked: boolean | null
    pendingOauthProvider: $Enums.OauthProvider | null
    pendingOauthSub: string | null
    pendingOauthName: string | null
    requestIp: string | null
    deviceFingerprintHash: string | null
    expiresAt: Date | null
    usedAt: Date | null
    revokedAt: Date | null
    createdAt: Date | null
  }

  export type OtpChallengeMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    emailNormalized: string | null
    purpose: $Enums.OtpPurpose | null
    originatingFlow: $Enums.OtpOriginatingFlow | null
    originatingFlowIntent: $Enums.AuthFlowIntent | null
    otpHash: string | null
    attempts: number | null
    maxAttempts: number | null
    isLocked: boolean | null
    pendingOauthProvider: $Enums.OauthProvider | null
    pendingOauthSub: string | null
    pendingOauthName: string | null
    requestIp: string | null
    deviceFingerprintHash: string | null
    expiresAt: Date | null
    usedAt: Date | null
    revokedAt: Date | null
    createdAt: Date | null
  }

  export type OtpChallengeCountAggregateOutputType = {
    id: number
    userId: number
    emailNormalized: number
    purpose: number
    originatingFlow: number
    originatingFlowIntent: number
    otpHash: number
    attempts: number
    maxAttempts: number
    isLocked: number
    pendingOauthProvider: number
    pendingOauthSub: number
    pendingOauthName: number
    requestIp: number
    deviceFingerprintHash: number
    expiresAt: number
    usedAt: number
    revokedAt: number
    createdAt: number
    _all: number
  }


  export type OtpChallengeAvgAggregateInputType = {
    attempts?: true
    maxAttempts?: true
  }

  export type OtpChallengeSumAggregateInputType = {
    attempts?: true
    maxAttempts?: true
  }

  export type OtpChallengeMinAggregateInputType = {
    id?: true
    userId?: true
    emailNormalized?: true
    purpose?: true
    originatingFlow?: true
    originatingFlowIntent?: true
    otpHash?: true
    attempts?: true
    maxAttempts?: true
    isLocked?: true
    pendingOauthProvider?: true
    pendingOauthSub?: true
    pendingOauthName?: true
    requestIp?: true
    deviceFingerprintHash?: true
    expiresAt?: true
    usedAt?: true
    revokedAt?: true
    createdAt?: true
  }

  export type OtpChallengeMaxAggregateInputType = {
    id?: true
    userId?: true
    emailNormalized?: true
    purpose?: true
    originatingFlow?: true
    originatingFlowIntent?: true
    otpHash?: true
    attempts?: true
    maxAttempts?: true
    isLocked?: true
    pendingOauthProvider?: true
    pendingOauthSub?: true
    pendingOauthName?: true
    requestIp?: true
    deviceFingerprintHash?: true
    expiresAt?: true
    usedAt?: true
    revokedAt?: true
    createdAt?: true
  }

  export type OtpChallengeCountAggregateInputType = {
    id?: true
    userId?: true
    emailNormalized?: true
    purpose?: true
    originatingFlow?: true
    originatingFlowIntent?: true
    otpHash?: true
    attempts?: true
    maxAttempts?: true
    isLocked?: true
    pendingOauthProvider?: true
    pendingOauthSub?: true
    pendingOauthName?: true
    requestIp?: true
    deviceFingerprintHash?: true
    expiresAt?: true
    usedAt?: true
    revokedAt?: true
    createdAt?: true
    _all?: true
  }

  export type OtpChallengeAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OtpChallenge to aggregate.
     */
    where?: OtpChallengeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OtpChallenges to fetch.
     */
    orderBy?: OtpChallengeOrderByWithRelationInput | OtpChallengeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OtpChallengeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OtpChallenges from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OtpChallenges.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OtpChallenges
    **/
    _count?: true | OtpChallengeCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: OtpChallengeAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: OtpChallengeSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OtpChallengeMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OtpChallengeMaxAggregateInputType
  }

  export type GetOtpChallengeAggregateType<T extends OtpChallengeAggregateArgs> = {
        [P in keyof T & keyof AggregateOtpChallenge]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOtpChallenge[P]>
      : GetScalarType<T[P], AggregateOtpChallenge[P]>
  }




  export type OtpChallengeGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OtpChallengeWhereInput
    orderBy?: OtpChallengeOrderByWithAggregationInput | OtpChallengeOrderByWithAggregationInput[]
    by: OtpChallengeScalarFieldEnum[] | OtpChallengeScalarFieldEnum
    having?: OtpChallengeScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OtpChallengeCountAggregateInputType | true
    _avg?: OtpChallengeAvgAggregateInputType
    _sum?: OtpChallengeSumAggregateInputType
    _min?: OtpChallengeMinAggregateInputType
    _max?: OtpChallengeMaxAggregateInputType
  }

  export type OtpChallengeGroupByOutputType = {
    id: string
    userId: string | null
    emailNormalized: string
    purpose: $Enums.OtpPurpose
    originatingFlow: $Enums.OtpOriginatingFlow
    originatingFlowIntent: $Enums.AuthFlowIntent
    otpHash: string
    attempts: number
    maxAttempts: number
    isLocked: boolean
    pendingOauthProvider: $Enums.OauthProvider | null
    pendingOauthSub: string | null
    pendingOauthName: string | null
    requestIp: string
    deviceFingerprintHash: string
    expiresAt: Date
    usedAt: Date | null
    revokedAt: Date | null
    createdAt: Date
    _count: OtpChallengeCountAggregateOutputType | null
    _avg: OtpChallengeAvgAggregateOutputType | null
    _sum: OtpChallengeSumAggregateOutputType | null
    _min: OtpChallengeMinAggregateOutputType | null
    _max: OtpChallengeMaxAggregateOutputType | null
  }

  type GetOtpChallengeGroupByPayload<T extends OtpChallengeGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OtpChallengeGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OtpChallengeGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OtpChallengeGroupByOutputType[P]>
            : GetScalarType<T[P], OtpChallengeGroupByOutputType[P]>
        }
      >
    >


  export type OtpChallengeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    emailNormalized?: boolean
    purpose?: boolean
    originatingFlow?: boolean
    originatingFlowIntent?: boolean
    otpHash?: boolean
    attempts?: boolean
    maxAttempts?: boolean
    isLocked?: boolean
    pendingOauthProvider?: boolean
    pendingOauthSub?: boolean
    pendingOauthName?: boolean
    requestIp?: boolean
    deviceFingerprintHash?: boolean
    expiresAt?: boolean
    usedAt?: boolean
    revokedAt?: boolean
    createdAt?: boolean
    user?: boolean | OtpChallenge$userArgs<ExtArgs>
    riskEvaluations?: boolean | OtpChallenge$riskEvaluationsArgs<ExtArgs>
    passwordResetToken?: boolean | OtpChallenge$passwordResetTokenArgs<ExtArgs>
    _count?: boolean | OtpChallengeCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["otpChallenge"]>

  export type OtpChallengeSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    emailNormalized?: boolean
    purpose?: boolean
    originatingFlow?: boolean
    originatingFlowIntent?: boolean
    otpHash?: boolean
    attempts?: boolean
    maxAttempts?: boolean
    isLocked?: boolean
    pendingOauthProvider?: boolean
    pendingOauthSub?: boolean
    pendingOauthName?: boolean
    requestIp?: boolean
    deviceFingerprintHash?: boolean
    expiresAt?: boolean
    usedAt?: boolean
    revokedAt?: boolean
    createdAt?: boolean
    user?: boolean | OtpChallenge$userArgs<ExtArgs>
  }, ExtArgs["result"]["otpChallenge"]>

  export type OtpChallengeSelectScalar = {
    id?: boolean
    userId?: boolean
    emailNormalized?: boolean
    purpose?: boolean
    originatingFlow?: boolean
    originatingFlowIntent?: boolean
    otpHash?: boolean
    attempts?: boolean
    maxAttempts?: boolean
    isLocked?: boolean
    pendingOauthProvider?: boolean
    pendingOauthSub?: boolean
    pendingOauthName?: boolean
    requestIp?: boolean
    deviceFingerprintHash?: boolean
    expiresAt?: boolean
    usedAt?: boolean
    revokedAt?: boolean
    createdAt?: boolean
  }

  export type OtpChallengeInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | OtpChallenge$userArgs<ExtArgs>
    riskEvaluations?: boolean | OtpChallenge$riskEvaluationsArgs<ExtArgs>
    passwordResetToken?: boolean | OtpChallenge$passwordResetTokenArgs<ExtArgs>
    _count?: boolean | OtpChallengeCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type OtpChallengeIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | OtpChallenge$userArgs<ExtArgs>
  }

  export type $OtpChallengePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OtpChallenge"
    objects: {
      user: Prisma.$IdentifierPayload<ExtArgs> | null
      riskEvaluations: Prisma.$SignupRiskEvaluationPayload<ExtArgs>[]
      passwordResetToken: Prisma.$PasswordResetTokenPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string | null
      emailNormalized: string
      purpose: $Enums.OtpPurpose
      originatingFlow: $Enums.OtpOriginatingFlow
      originatingFlowIntent: $Enums.AuthFlowIntent
      otpHash: string
      attempts: number
      maxAttempts: number
      isLocked: boolean
      pendingOauthProvider: $Enums.OauthProvider | null
      pendingOauthSub: string | null
      pendingOauthName: string | null
      requestIp: string
      deviceFingerprintHash: string
      expiresAt: Date
      usedAt: Date | null
      revokedAt: Date | null
      createdAt: Date
    }, ExtArgs["result"]["otpChallenge"]>
    composites: {}
  }

  type OtpChallengeGetPayload<S extends boolean | null | undefined | OtpChallengeDefaultArgs> = $Result.GetResult<Prisma.$OtpChallengePayload, S>

  type OtpChallengeCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<OtpChallengeFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: OtpChallengeCountAggregateInputType | true
    }

  export interface OtpChallengeDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OtpChallenge'], meta: { name: 'OtpChallenge' } }
    /**
     * Find zero or one OtpChallenge that matches the filter.
     * @param {OtpChallengeFindUniqueArgs} args - Arguments to find a OtpChallenge
     * @example
     * // Get one OtpChallenge
     * const otpChallenge = await prisma.otpChallenge.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OtpChallengeFindUniqueArgs>(args: SelectSubset<T, OtpChallengeFindUniqueArgs<ExtArgs>>): Prisma__OtpChallengeClient<$Result.GetResult<Prisma.$OtpChallengePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one OtpChallenge that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {OtpChallengeFindUniqueOrThrowArgs} args - Arguments to find a OtpChallenge
     * @example
     * // Get one OtpChallenge
     * const otpChallenge = await prisma.otpChallenge.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OtpChallengeFindUniqueOrThrowArgs>(args: SelectSubset<T, OtpChallengeFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OtpChallengeClient<$Result.GetResult<Prisma.$OtpChallengePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first OtpChallenge that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OtpChallengeFindFirstArgs} args - Arguments to find a OtpChallenge
     * @example
     * // Get one OtpChallenge
     * const otpChallenge = await prisma.otpChallenge.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OtpChallengeFindFirstArgs>(args?: SelectSubset<T, OtpChallengeFindFirstArgs<ExtArgs>>): Prisma__OtpChallengeClient<$Result.GetResult<Prisma.$OtpChallengePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first OtpChallenge that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OtpChallengeFindFirstOrThrowArgs} args - Arguments to find a OtpChallenge
     * @example
     * // Get one OtpChallenge
     * const otpChallenge = await prisma.otpChallenge.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OtpChallengeFindFirstOrThrowArgs>(args?: SelectSubset<T, OtpChallengeFindFirstOrThrowArgs<ExtArgs>>): Prisma__OtpChallengeClient<$Result.GetResult<Prisma.$OtpChallengePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more OtpChallenges that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OtpChallengeFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OtpChallenges
     * const otpChallenges = await prisma.otpChallenge.findMany()
     * 
     * // Get first 10 OtpChallenges
     * const otpChallenges = await prisma.otpChallenge.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const otpChallengeWithIdOnly = await prisma.otpChallenge.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OtpChallengeFindManyArgs>(args?: SelectSubset<T, OtpChallengeFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OtpChallengePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a OtpChallenge.
     * @param {OtpChallengeCreateArgs} args - Arguments to create a OtpChallenge.
     * @example
     * // Create one OtpChallenge
     * const OtpChallenge = await prisma.otpChallenge.create({
     *   data: {
     *     // ... data to create a OtpChallenge
     *   }
     * })
     * 
     */
    create<T extends OtpChallengeCreateArgs>(args: SelectSubset<T, OtpChallengeCreateArgs<ExtArgs>>): Prisma__OtpChallengeClient<$Result.GetResult<Prisma.$OtpChallengePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many OtpChallenges.
     * @param {OtpChallengeCreateManyArgs} args - Arguments to create many OtpChallenges.
     * @example
     * // Create many OtpChallenges
     * const otpChallenge = await prisma.otpChallenge.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OtpChallengeCreateManyArgs>(args?: SelectSubset<T, OtpChallengeCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OtpChallenges and returns the data saved in the database.
     * @param {OtpChallengeCreateManyAndReturnArgs} args - Arguments to create many OtpChallenges.
     * @example
     * // Create many OtpChallenges
     * const otpChallenge = await prisma.otpChallenge.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OtpChallenges and only return the `id`
     * const otpChallengeWithIdOnly = await prisma.otpChallenge.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OtpChallengeCreateManyAndReturnArgs>(args?: SelectSubset<T, OtpChallengeCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OtpChallengePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a OtpChallenge.
     * @param {OtpChallengeDeleteArgs} args - Arguments to delete one OtpChallenge.
     * @example
     * // Delete one OtpChallenge
     * const OtpChallenge = await prisma.otpChallenge.delete({
     *   where: {
     *     // ... filter to delete one OtpChallenge
     *   }
     * })
     * 
     */
    delete<T extends OtpChallengeDeleteArgs>(args: SelectSubset<T, OtpChallengeDeleteArgs<ExtArgs>>): Prisma__OtpChallengeClient<$Result.GetResult<Prisma.$OtpChallengePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one OtpChallenge.
     * @param {OtpChallengeUpdateArgs} args - Arguments to update one OtpChallenge.
     * @example
     * // Update one OtpChallenge
     * const otpChallenge = await prisma.otpChallenge.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OtpChallengeUpdateArgs>(args: SelectSubset<T, OtpChallengeUpdateArgs<ExtArgs>>): Prisma__OtpChallengeClient<$Result.GetResult<Prisma.$OtpChallengePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more OtpChallenges.
     * @param {OtpChallengeDeleteManyArgs} args - Arguments to filter OtpChallenges to delete.
     * @example
     * // Delete a few OtpChallenges
     * const { count } = await prisma.otpChallenge.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OtpChallengeDeleteManyArgs>(args?: SelectSubset<T, OtpChallengeDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OtpChallenges.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OtpChallengeUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OtpChallenges
     * const otpChallenge = await prisma.otpChallenge.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OtpChallengeUpdateManyArgs>(args: SelectSubset<T, OtpChallengeUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one OtpChallenge.
     * @param {OtpChallengeUpsertArgs} args - Arguments to update or create a OtpChallenge.
     * @example
     * // Update or create a OtpChallenge
     * const otpChallenge = await prisma.otpChallenge.upsert({
     *   create: {
     *     // ... data to create a OtpChallenge
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OtpChallenge we want to update
     *   }
     * })
     */
    upsert<T extends OtpChallengeUpsertArgs>(args: SelectSubset<T, OtpChallengeUpsertArgs<ExtArgs>>): Prisma__OtpChallengeClient<$Result.GetResult<Prisma.$OtpChallengePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of OtpChallenges.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OtpChallengeCountArgs} args - Arguments to filter OtpChallenges to count.
     * @example
     * // Count the number of OtpChallenges
     * const count = await prisma.otpChallenge.count({
     *   where: {
     *     // ... the filter for the OtpChallenges we want to count
     *   }
     * })
    **/
    count<T extends OtpChallengeCountArgs>(
      args?: Subset<T, OtpChallengeCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OtpChallengeCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OtpChallenge.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OtpChallengeAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OtpChallengeAggregateArgs>(args: Subset<T, OtpChallengeAggregateArgs>): Prisma.PrismaPromise<GetOtpChallengeAggregateType<T>>

    /**
     * Group by OtpChallenge.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OtpChallengeGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OtpChallengeGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OtpChallengeGroupByArgs['orderBy'] }
        : { orderBy?: OtpChallengeGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OtpChallengeGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOtpChallengeGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OtpChallenge model
   */
  readonly fields: OtpChallengeFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OtpChallenge.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OtpChallengeClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends OtpChallenge$userArgs<ExtArgs> = {}>(args?: Subset<T, OtpChallenge$userArgs<ExtArgs>>): Prisma__IdentifierClient<$Result.GetResult<Prisma.$IdentifierPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    riskEvaluations<T extends OtpChallenge$riskEvaluationsArgs<ExtArgs> = {}>(args?: Subset<T, OtpChallenge$riskEvaluationsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SignupRiskEvaluationPayload<ExtArgs>, T, "findMany"> | Null>
    passwordResetToken<T extends OtpChallenge$passwordResetTokenArgs<ExtArgs> = {}>(args?: Subset<T, OtpChallenge$passwordResetTokenArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the OtpChallenge model
   */ 
  interface OtpChallengeFieldRefs {
    readonly id: FieldRef<"OtpChallenge", 'String'>
    readonly userId: FieldRef<"OtpChallenge", 'String'>
    readonly emailNormalized: FieldRef<"OtpChallenge", 'String'>
    readonly purpose: FieldRef<"OtpChallenge", 'OtpPurpose'>
    readonly originatingFlow: FieldRef<"OtpChallenge", 'OtpOriginatingFlow'>
    readonly originatingFlowIntent: FieldRef<"OtpChallenge", 'AuthFlowIntent'>
    readonly otpHash: FieldRef<"OtpChallenge", 'String'>
    readonly attempts: FieldRef<"OtpChallenge", 'Int'>
    readonly maxAttempts: FieldRef<"OtpChallenge", 'Int'>
    readonly isLocked: FieldRef<"OtpChallenge", 'Boolean'>
    readonly pendingOauthProvider: FieldRef<"OtpChallenge", 'OauthProvider'>
    readonly pendingOauthSub: FieldRef<"OtpChallenge", 'String'>
    readonly pendingOauthName: FieldRef<"OtpChallenge", 'String'>
    readonly requestIp: FieldRef<"OtpChallenge", 'String'>
    readonly deviceFingerprintHash: FieldRef<"OtpChallenge", 'String'>
    readonly expiresAt: FieldRef<"OtpChallenge", 'DateTime'>
    readonly usedAt: FieldRef<"OtpChallenge", 'DateTime'>
    readonly revokedAt: FieldRef<"OtpChallenge", 'DateTime'>
    readonly createdAt: FieldRef<"OtpChallenge", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OtpChallenge findUnique
   */
  export type OtpChallengeFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpChallenge
     */
    select?: OtpChallengeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OtpChallengeInclude<ExtArgs> | null
    /**
     * Filter, which OtpChallenge to fetch.
     */
    where: OtpChallengeWhereUniqueInput
  }

  /**
   * OtpChallenge findUniqueOrThrow
   */
  export type OtpChallengeFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpChallenge
     */
    select?: OtpChallengeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OtpChallengeInclude<ExtArgs> | null
    /**
     * Filter, which OtpChallenge to fetch.
     */
    where: OtpChallengeWhereUniqueInput
  }

  /**
   * OtpChallenge findFirst
   */
  export type OtpChallengeFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpChallenge
     */
    select?: OtpChallengeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OtpChallengeInclude<ExtArgs> | null
    /**
     * Filter, which OtpChallenge to fetch.
     */
    where?: OtpChallengeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OtpChallenges to fetch.
     */
    orderBy?: OtpChallengeOrderByWithRelationInput | OtpChallengeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OtpChallenges.
     */
    cursor?: OtpChallengeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OtpChallenges from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OtpChallenges.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OtpChallenges.
     */
    distinct?: OtpChallengeScalarFieldEnum | OtpChallengeScalarFieldEnum[]
  }

  /**
   * OtpChallenge findFirstOrThrow
   */
  export type OtpChallengeFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpChallenge
     */
    select?: OtpChallengeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OtpChallengeInclude<ExtArgs> | null
    /**
     * Filter, which OtpChallenge to fetch.
     */
    where?: OtpChallengeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OtpChallenges to fetch.
     */
    orderBy?: OtpChallengeOrderByWithRelationInput | OtpChallengeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OtpChallenges.
     */
    cursor?: OtpChallengeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OtpChallenges from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OtpChallenges.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OtpChallenges.
     */
    distinct?: OtpChallengeScalarFieldEnum | OtpChallengeScalarFieldEnum[]
  }

  /**
   * OtpChallenge findMany
   */
  export type OtpChallengeFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpChallenge
     */
    select?: OtpChallengeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OtpChallengeInclude<ExtArgs> | null
    /**
     * Filter, which OtpChallenges to fetch.
     */
    where?: OtpChallengeWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OtpChallenges to fetch.
     */
    orderBy?: OtpChallengeOrderByWithRelationInput | OtpChallengeOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OtpChallenges.
     */
    cursor?: OtpChallengeWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OtpChallenges from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OtpChallenges.
     */
    skip?: number
    distinct?: OtpChallengeScalarFieldEnum | OtpChallengeScalarFieldEnum[]
  }

  /**
   * OtpChallenge create
   */
  export type OtpChallengeCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpChallenge
     */
    select?: OtpChallengeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OtpChallengeInclude<ExtArgs> | null
    /**
     * The data needed to create a OtpChallenge.
     */
    data: XOR<OtpChallengeCreateInput, OtpChallengeUncheckedCreateInput>
  }

  /**
   * OtpChallenge createMany
   */
  export type OtpChallengeCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OtpChallenges.
     */
    data: OtpChallengeCreateManyInput | OtpChallengeCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OtpChallenge createManyAndReturn
   */
  export type OtpChallengeCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpChallenge
     */
    select?: OtpChallengeSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many OtpChallenges.
     */
    data: OtpChallengeCreateManyInput | OtpChallengeCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OtpChallengeIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * OtpChallenge update
   */
  export type OtpChallengeUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpChallenge
     */
    select?: OtpChallengeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OtpChallengeInclude<ExtArgs> | null
    /**
     * The data needed to update a OtpChallenge.
     */
    data: XOR<OtpChallengeUpdateInput, OtpChallengeUncheckedUpdateInput>
    /**
     * Choose, which OtpChallenge to update.
     */
    where: OtpChallengeWhereUniqueInput
  }

  /**
   * OtpChallenge updateMany
   */
  export type OtpChallengeUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OtpChallenges.
     */
    data: XOR<OtpChallengeUpdateManyMutationInput, OtpChallengeUncheckedUpdateManyInput>
    /**
     * Filter which OtpChallenges to update
     */
    where?: OtpChallengeWhereInput
  }

  /**
   * OtpChallenge upsert
   */
  export type OtpChallengeUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpChallenge
     */
    select?: OtpChallengeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OtpChallengeInclude<ExtArgs> | null
    /**
     * The filter to search for the OtpChallenge to update in case it exists.
     */
    where: OtpChallengeWhereUniqueInput
    /**
     * In case the OtpChallenge found by the `where` argument doesn't exist, create a new OtpChallenge with this data.
     */
    create: XOR<OtpChallengeCreateInput, OtpChallengeUncheckedCreateInput>
    /**
     * In case the OtpChallenge was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OtpChallengeUpdateInput, OtpChallengeUncheckedUpdateInput>
  }

  /**
   * OtpChallenge delete
   */
  export type OtpChallengeDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpChallenge
     */
    select?: OtpChallengeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OtpChallengeInclude<ExtArgs> | null
    /**
     * Filter which OtpChallenge to delete.
     */
    where: OtpChallengeWhereUniqueInput
  }

  /**
   * OtpChallenge deleteMany
   */
  export type OtpChallengeDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OtpChallenges to delete
     */
    where?: OtpChallengeWhereInput
  }

  /**
   * OtpChallenge.user
   */
  export type OtpChallenge$userArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identifier
     */
    select?: IdentifierSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentifierInclude<ExtArgs> | null
    where?: IdentifierWhereInput
  }

  /**
   * OtpChallenge.riskEvaluations
   */
  export type OtpChallenge$riskEvaluationsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SignupRiskEvaluation
     */
    select?: SignupRiskEvaluationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignupRiskEvaluationInclude<ExtArgs> | null
    where?: SignupRiskEvaluationWhereInput
    orderBy?: SignupRiskEvaluationOrderByWithRelationInput | SignupRiskEvaluationOrderByWithRelationInput[]
    cursor?: SignupRiskEvaluationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SignupRiskEvaluationScalarFieldEnum | SignupRiskEvaluationScalarFieldEnum[]
  }

  /**
   * OtpChallenge.passwordResetToken
   */
  export type OtpChallenge$passwordResetTokenArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    where?: PasswordResetTokenWhereInput
  }

  /**
   * OtpChallenge without action
   */
  export type OtpChallengeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OtpChallenge
     */
    select?: OtpChallengeSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OtpChallengeInclude<ExtArgs> | null
  }


  /**
   * Model PasswordResetToken
   */

  export type AggregatePasswordResetToken = {
    _count: PasswordResetTokenCountAggregateOutputType | null
    _min: PasswordResetTokenMinAggregateOutputType | null
    _max: PasswordResetTokenMaxAggregateOutputType | null
  }

  export type PasswordResetTokenMinAggregateOutputType = {
    id: string | null
    userId: string | null
    otpChallengeId: string | null
    tokenHash: string | null
    expiresAt: Date | null
    usedAt: Date | null
    revokedAt: Date | null
    createdAt: Date | null
  }

  export type PasswordResetTokenMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    otpChallengeId: string | null
    tokenHash: string | null
    expiresAt: Date | null
    usedAt: Date | null
    revokedAt: Date | null
    createdAt: Date | null
  }

  export type PasswordResetTokenCountAggregateOutputType = {
    id: number
    userId: number
    otpChallengeId: number
    tokenHash: number
    expiresAt: number
    usedAt: number
    revokedAt: number
    createdAt: number
    _all: number
  }


  export type PasswordResetTokenMinAggregateInputType = {
    id?: true
    userId?: true
    otpChallengeId?: true
    tokenHash?: true
    expiresAt?: true
    usedAt?: true
    revokedAt?: true
    createdAt?: true
  }

  export type PasswordResetTokenMaxAggregateInputType = {
    id?: true
    userId?: true
    otpChallengeId?: true
    tokenHash?: true
    expiresAt?: true
    usedAt?: true
    revokedAt?: true
    createdAt?: true
  }

  export type PasswordResetTokenCountAggregateInputType = {
    id?: true
    userId?: true
    otpChallengeId?: true
    tokenHash?: true
    expiresAt?: true
    usedAt?: true
    revokedAt?: true
    createdAt?: true
    _all?: true
  }

  export type PasswordResetTokenAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PasswordResetToken to aggregate.
     */
    where?: PasswordResetTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PasswordResetTokens to fetch.
     */
    orderBy?: PasswordResetTokenOrderByWithRelationInput | PasswordResetTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: PasswordResetTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PasswordResetTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PasswordResetTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned PasswordResetTokens
    **/
    _count?: true | PasswordResetTokenCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: PasswordResetTokenMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: PasswordResetTokenMaxAggregateInputType
  }

  export type GetPasswordResetTokenAggregateType<T extends PasswordResetTokenAggregateArgs> = {
        [P in keyof T & keyof AggregatePasswordResetToken]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregatePasswordResetToken[P]>
      : GetScalarType<T[P], AggregatePasswordResetToken[P]>
  }




  export type PasswordResetTokenGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: PasswordResetTokenWhereInput
    orderBy?: PasswordResetTokenOrderByWithAggregationInput | PasswordResetTokenOrderByWithAggregationInput[]
    by: PasswordResetTokenScalarFieldEnum[] | PasswordResetTokenScalarFieldEnum
    having?: PasswordResetTokenScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: PasswordResetTokenCountAggregateInputType | true
    _min?: PasswordResetTokenMinAggregateInputType
    _max?: PasswordResetTokenMaxAggregateInputType
  }

  export type PasswordResetTokenGroupByOutputType = {
    id: string
    userId: string
    otpChallengeId: string
    tokenHash: string
    expiresAt: Date
    usedAt: Date | null
    revokedAt: Date | null
    createdAt: Date
    _count: PasswordResetTokenCountAggregateOutputType | null
    _min: PasswordResetTokenMinAggregateOutputType | null
    _max: PasswordResetTokenMaxAggregateOutputType | null
  }

  type GetPasswordResetTokenGroupByPayload<T extends PasswordResetTokenGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<PasswordResetTokenGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof PasswordResetTokenGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], PasswordResetTokenGroupByOutputType[P]>
            : GetScalarType<T[P], PasswordResetTokenGroupByOutputType[P]>
        }
      >
    >


  export type PasswordResetTokenSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    otpChallengeId?: boolean
    tokenHash?: boolean
    expiresAt?: boolean
    usedAt?: boolean
    revokedAt?: boolean
    createdAt?: boolean
    user?: boolean | IdentifierDefaultArgs<ExtArgs>
    otpChallenge?: boolean | OtpChallengeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["passwordResetToken"]>

  export type PasswordResetTokenSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    otpChallengeId?: boolean
    tokenHash?: boolean
    expiresAt?: boolean
    usedAt?: boolean
    revokedAt?: boolean
    createdAt?: boolean
    user?: boolean | IdentifierDefaultArgs<ExtArgs>
    otpChallenge?: boolean | OtpChallengeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["passwordResetToken"]>

  export type PasswordResetTokenSelectScalar = {
    id?: boolean
    userId?: boolean
    otpChallengeId?: boolean
    tokenHash?: boolean
    expiresAt?: boolean
    usedAt?: boolean
    revokedAt?: boolean
    createdAt?: boolean
  }

  export type PasswordResetTokenInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | IdentifierDefaultArgs<ExtArgs>
    otpChallenge?: boolean | OtpChallengeDefaultArgs<ExtArgs>
  }
  export type PasswordResetTokenIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | IdentifierDefaultArgs<ExtArgs>
    otpChallenge?: boolean | OtpChallengeDefaultArgs<ExtArgs>
  }

  export type $PasswordResetTokenPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "PasswordResetToken"
    objects: {
      user: Prisma.$IdentifierPayload<ExtArgs>
      otpChallenge: Prisma.$OtpChallengePayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      otpChallengeId: string
      tokenHash: string
      expiresAt: Date
      usedAt: Date | null
      revokedAt: Date | null
      createdAt: Date
    }, ExtArgs["result"]["passwordResetToken"]>
    composites: {}
  }

  type PasswordResetTokenGetPayload<S extends boolean | null | undefined | PasswordResetTokenDefaultArgs> = $Result.GetResult<Prisma.$PasswordResetTokenPayload, S>

  type PasswordResetTokenCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<PasswordResetTokenFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: PasswordResetTokenCountAggregateInputType | true
    }

  export interface PasswordResetTokenDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['PasswordResetToken'], meta: { name: 'PasswordResetToken' } }
    /**
     * Find zero or one PasswordResetToken that matches the filter.
     * @param {PasswordResetTokenFindUniqueArgs} args - Arguments to find a PasswordResetToken
     * @example
     * // Get one PasswordResetToken
     * const passwordResetToken = await prisma.passwordResetToken.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends PasswordResetTokenFindUniqueArgs>(args: SelectSubset<T, PasswordResetTokenFindUniqueArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one PasswordResetToken that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {PasswordResetTokenFindUniqueOrThrowArgs} args - Arguments to find a PasswordResetToken
     * @example
     * // Get one PasswordResetToken
     * const passwordResetToken = await prisma.passwordResetToken.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends PasswordResetTokenFindUniqueOrThrowArgs>(args: SelectSubset<T, PasswordResetTokenFindUniqueOrThrowArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first PasswordResetToken that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PasswordResetTokenFindFirstArgs} args - Arguments to find a PasswordResetToken
     * @example
     * // Get one PasswordResetToken
     * const passwordResetToken = await prisma.passwordResetToken.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends PasswordResetTokenFindFirstArgs>(args?: SelectSubset<T, PasswordResetTokenFindFirstArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first PasswordResetToken that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PasswordResetTokenFindFirstOrThrowArgs} args - Arguments to find a PasswordResetToken
     * @example
     * // Get one PasswordResetToken
     * const passwordResetToken = await prisma.passwordResetToken.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends PasswordResetTokenFindFirstOrThrowArgs>(args?: SelectSubset<T, PasswordResetTokenFindFirstOrThrowArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more PasswordResetTokens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PasswordResetTokenFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all PasswordResetTokens
     * const passwordResetTokens = await prisma.passwordResetToken.findMany()
     * 
     * // Get first 10 PasswordResetTokens
     * const passwordResetTokens = await prisma.passwordResetToken.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const passwordResetTokenWithIdOnly = await prisma.passwordResetToken.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends PasswordResetTokenFindManyArgs>(args?: SelectSubset<T, PasswordResetTokenFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a PasswordResetToken.
     * @param {PasswordResetTokenCreateArgs} args - Arguments to create a PasswordResetToken.
     * @example
     * // Create one PasswordResetToken
     * const PasswordResetToken = await prisma.passwordResetToken.create({
     *   data: {
     *     // ... data to create a PasswordResetToken
     *   }
     * })
     * 
     */
    create<T extends PasswordResetTokenCreateArgs>(args: SelectSubset<T, PasswordResetTokenCreateArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many PasswordResetTokens.
     * @param {PasswordResetTokenCreateManyArgs} args - Arguments to create many PasswordResetTokens.
     * @example
     * // Create many PasswordResetTokens
     * const passwordResetToken = await prisma.passwordResetToken.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends PasswordResetTokenCreateManyArgs>(args?: SelectSubset<T, PasswordResetTokenCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many PasswordResetTokens and returns the data saved in the database.
     * @param {PasswordResetTokenCreateManyAndReturnArgs} args - Arguments to create many PasswordResetTokens.
     * @example
     * // Create many PasswordResetTokens
     * const passwordResetToken = await prisma.passwordResetToken.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many PasswordResetTokens and only return the `id`
     * const passwordResetTokenWithIdOnly = await prisma.passwordResetToken.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends PasswordResetTokenCreateManyAndReturnArgs>(args?: SelectSubset<T, PasswordResetTokenCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a PasswordResetToken.
     * @param {PasswordResetTokenDeleteArgs} args - Arguments to delete one PasswordResetToken.
     * @example
     * // Delete one PasswordResetToken
     * const PasswordResetToken = await prisma.passwordResetToken.delete({
     *   where: {
     *     // ... filter to delete one PasswordResetToken
     *   }
     * })
     * 
     */
    delete<T extends PasswordResetTokenDeleteArgs>(args: SelectSubset<T, PasswordResetTokenDeleteArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one PasswordResetToken.
     * @param {PasswordResetTokenUpdateArgs} args - Arguments to update one PasswordResetToken.
     * @example
     * // Update one PasswordResetToken
     * const passwordResetToken = await prisma.passwordResetToken.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends PasswordResetTokenUpdateArgs>(args: SelectSubset<T, PasswordResetTokenUpdateArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more PasswordResetTokens.
     * @param {PasswordResetTokenDeleteManyArgs} args - Arguments to filter PasswordResetTokens to delete.
     * @example
     * // Delete a few PasswordResetTokens
     * const { count } = await prisma.passwordResetToken.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends PasswordResetTokenDeleteManyArgs>(args?: SelectSubset<T, PasswordResetTokenDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more PasswordResetTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PasswordResetTokenUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many PasswordResetTokens
     * const passwordResetToken = await prisma.passwordResetToken.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends PasswordResetTokenUpdateManyArgs>(args: SelectSubset<T, PasswordResetTokenUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one PasswordResetToken.
     * @param {PasswordResetTokenUpsertArgs} args - Arguments to update or create a PasswordResetToken.
     * @example
     * // Update or create a PasswordResetToken
     * const passwordResetToken = await prisma.passwordResetToken.upsert({
     *   create: {
     *     // ... data to create a PasswordResetToken
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the PasswordResetToken we want to update
     *   }
     * })
     */
    upsert<T extends PasswordResetTokenUpsertArgs>(args: SelectSubset<T, PasswordResetTokenUpsertArgs<ExtArgs>>): Prisma__PasswordResetTokenClient<$Result.GetResult<Prisma.$PasswordResetTokenPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of PasswordResetTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PasswordResetTokenCountArgs} args - Arguments to filter PasswordResetTokens to count.
     * @example
     * // Count the number of PasswordResetTokens
     * const count = await prisma.passwordResetToken.count({
     *   where: {
     *     // ... the filter for the PasswordResetTokens we want to count
     *   }
     * })
    **/
    count<T extends PasswordResetTokenCountArgs>(
      args?: Subset<T, PasswordResetTokenCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], PasswordResetTokenCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a PasswordResetToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PasswordResetTokenAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends PasswordResetTokenAggregateArgs>(args: Subset<T, PasswordResetTokenAggregateArgs>): Prisma.PrismaPromise<GetPasswordResetTokenAggregateType<T>>

    /**
     * Group by PasswordResetToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {PasswordResetTokenGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends PasswordResetTokenGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: PasswordResetTokenGroupByArgs['orderBy'] }
        : { orderBy?: PasswordResetTokenGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, PasswordResetTokenGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPasswordResetTokenGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the PasswordResetToken model
   */
  readonly fields: PasswordResetTokenFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for PasswordResetToken.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__PasswordResetTokenClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends IdentifierDefaultArgs<ExtArgs> = {}>(args?: Subset<T, IdentifierDefaultArgs<ExtArgs>>): Prisma__IdentifierClient<$Result.GetResult<Prisma.$IdentifierPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    otpChallenge<T extends OtpChallengeDefaultArgs<ExtArgs> = {}>(args?: Subset<T, OtpChallengeDefaultArgs<ExtArgs>>): Prisma__OtpChallengeClient<$Result.GetResult<Prisma.$OtpChallengePayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the PasswordResetToken model
   */ 
  interface PasswordResetTokenFieldRefs {
    readonly id: FieldRef<"PasswordResetToken", 'String'>
    readonly userId: FieldRef<"PasswordResetToken", 'String'>
    readonly otpChallengeId: FieldRef<"PasswordResetToken", 'String'>
    readonly tokenHash: FieldRef<"PasswordResetToken", 'String'>
    readonly expiresAt: FieldRef<"PasswordResetToken", 'DateTime'>
    readonly usedAt: FieldRef<"PasswordResetToken", 'DateTime'>
    readonly revokedAt: FieldRef<"PasswordResetToken", 'DateTime'>
    readonly createdAt: FieldRef<"PasswordResetToken", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * PasswordResetToken findUnique
   */
  export type PasswordResetTokenFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * Filter, which PasswordResetToken to fetch.
     */
    where: PasswordResetTokenWhereUniqueInput
  }

  /**
   * PasswordResetToken findUniqueOrThrow
   */
  export type PasswordResetTokenFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * Filter, which PasswordResetToken to fetch.
     */
    where: PasswordResetTokenWhereUniqueInput
  }

  /**
   * PasswordResetToken findFirst
   */
  export type PasswordResetTokenFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * Filter, which PasswordResetToken to fetch.
     */
    where?: PasswordResetTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PasswordResetTokens to fetch.
     */
    orderBy?: PasswordResetTokenOrderByWithRelationInput | PasswordResetTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PasswordResetTokens.
     */
    cursor?: PasswordResetTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PasswordResetTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PasswordResetTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PasswordResetTokens.
     */
    distinct?: PasswordResetTokenScalarFieldEnum | PasswordResetTokenScalarFieldEnum[]
  }

  /**
   * PasswordResetToken findFirstOrThrow
   */
  export type PasswordResetTokenFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * Filter, which PasswordResetToken to fetch.
     */
    where?: PasswordResetTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PasswordResetTokens to fetch.
     */
    orderBy?: PasswordResetTokenOrderByWithRelationInput | PasswordResetTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for PasswordResetTokens.
     */
    cursor?: PasswordResetTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PasswordResetTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PasswordResetTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of PasswordResetTokens.
     */
    distinct?: PasswordResetTokenScalarFieldEnum | PasswordResetTokenScalarFieldEnum[]
  }

  /**
   * PasswordResetToken findMany
   */
  export type PasswordResetTokenFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * Filter, which PasswordResetTokens to fetch.
     */
    where?: PasswordResetTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of PasswordResetTokens to fetch.
     */
    orderBy?: PasswordResetTokenOrderByWithRelationInput | PasswordResetTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing PasswordResetTokens.
     */
    cursor?: PasswordResetTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` PasswordResetTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` PasswordResetTokens.
     */
    skip?: number
    distinct?: PasswordResetTokenScalarFieldEnum | PasswordResetTokenScalarFieldEnum[]
  }

  /**
   * PasswordResetToken create
   */
  export type PasswordResetTokenCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * The data needed to create a PasswordResetToken.
     */
    data: XOR<PasswordResetTokenCreateInput, PasswordResetTokenUncheckedCreateInput>
  }

  /**
   * PasswordResetToken createMany
   */
  export type PasswordResetTokenCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many PasswordResetTokens.
     */
    data: PasswordResetTokenCreateManyInput | PasswordResetTokenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * PasswordResetToken createManyAndReturn
   */
  export type PasswordResetTokenCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many PasswordResetTokens.
     */
    data: PasswordResetTokenCreateManyInput | PasswordResetTokenCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * PasswordResetToken update
   */
  export type PasswordResetTokenUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * The data needed to update a PasswordResetToken.
     */
    data: XOR<PasswordResetTokenUpdateInput, PasswordResetTokenUncheckedUpdateInput>
    /**
     * Choose, which PasswordResetToken to update.
     */
    where: PasswordResetTokenWhereUniqueInput
  }

  /**
   * PasswordResetToken updateMany
   */
  export type PasswordResetTokenUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update PasswordResetTokens.
     */
    data: XOR<PasswordResetTokenUpdateManyMutationInput, PasswordResetTokenUncheckedUpdateManyInput>
    /**
     * Filter which PasswordResetTokens to update
     */
    where?: PasswordResetTokenWhereInput
  }

  /**
   * PasswordResetToken upsert
   */
  export type PasswordResetTokenUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * The filter to search for the PasswordResetToken to update in case it exists.
     */
    where: PasswordResetTokenWhereUniqueInput
    /**
     * In case the PasswordResetToken found by the `where` argument doesn't exist, create a new PasswordResetToken with this data.
     */
    create: XOR<PasswordResetTokenCreateInput, PasswordResetTokenUncheckedCreateInput>
    /**
     * In case the PasswordResetToken was found with the provided `where` argument, update it with this data.
     */
    update: XOR<PasswordResetTokenUpdateInput, PasswordResetTokenUncheckedUpdateInput>
  }

  /**
   * PasswordResetToken delete
   */
  export type PasswordResetTokenDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
    /**
     * Filter which PasswordResetToken to delete.
     */
    where: PasswordResetTokenWhereUniqueInput
  }

  /**
   * PasswordResetToken deleteMany
   */
  export type PasswordResetTokenDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which PasswordResetTokens to delete
     */
    where?: PasswordResetTokenWhereInput
  }

  /**
   * PasswordResetToken without action
   */
  export type PasswordResetTokenDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PasswordResetToken
     */
    select?: PasswordResetTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: PasswordResetTokenInclude<ExtArgs> | null
  }


  /**
   * Model TrustedDevice
   */

  export type AggregateTrustedDevice = {
    _count: TrustedDeviceCountAggregateOutputType | null
    _min: TrustedDeviceMinAggregateOutputType | null
    _max: TrustedDeviceMaxAggregateOutputType | null
  }

  export type TrustedDeviceMinAggregateOutputType = {
    id: string | null
    userId: string | null
    deviceFingerprintHash: string | null
    browser: string | null
    os: string | null
    userAgent: string | null
    lastIp: string | null
    coarseLocation: string | null
    isInitialSignupDevice: boolean | null
    isRevoked: boolean | null
    lastSeenAt: Date | null
    trustedUntil: Date | null
    createdAt: Date | null
  }

  export type TrustedDeviceMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    deviceFingerprintHash: string | null
    browser: string | null
    os: string | null
    userAgent: string | null
    lastIp: string | null
    coarseLocation: string | null
    isInitialSignupDevice: boolean | null
    isRevoked: boolean | null
    lastSeenAt: Date | null
    trustedUntil: Date | null
    createdAt: Date | null
  }

  export type TrustedDeviceCountAggregateOutputType = {
    id: number
    userId: number
    deviceFingerprintHash: number
    browser: number
    os: number
    userAgent: number
    lastIp: number
    coarseLocation: number
    isInitialSignupDevice: number
    isRevoked: number
    lastSeenAt: number
    trustedUntil: number
    createdAt: number
    _all: number
  }


  export type TrustedDeviceMinAggregateInputType = {
    id?: true
    userId?: true
    deviceFingerprintHash?: true
    browser?: true
    os?: true
    userAgent?: true
    lastIp?: true
    coarseLocation?: true
    isInitialSignupDevice?: true
    isRevoked?: true
    lastSeenAt?: true
    trustedUntil?: true
    createdAt?: true
  }

  export type TrustedDeviceMaxAggregateInputType = {
    id?: true
    userId?: true
    deviceFingerprintHash?: true
    browser?: true
    os?: true
    userAgent?: true
    lastIp?: true
    coarseLocation?: true
    isInitialSignupDevice?: true
    isRevoked?: true
    lastSeenAt?: true
    trustedUntil?: true
    createdAt?: true
  }

  export type TrustedDeviceCountAggregateInputType = {
    id?: true
    userId?: true
    deviceFingerprintHash?: true
    browser?: true
    os?: true
    userAgent?: true
    lastIp?: true
    coarseLocation?: true
    isInitialSignupDevice?: true
    isRevoked?: true
    lastSeenAt?: true
    trustedUntil?: true
    createdAt?: true
    _all?: true
  }

  export type TrustedDeviceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TrustedDevice to aggregate.
     */
    where?: TrustedDeviceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TrustedDevices to fetch.
     */
    orderBy?: TrustedDeviceOrderByWithRelationInput | TrustedDeviceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TrustedDeviceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TrustedDevices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TrustedDevices.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned TrustedDevices
    **/
    _count?: true | TrustedDeviceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TrustedDeviceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TrustedDeviceMaxAggregateInputType
  }

  export type GetTrustedDeviceAggregateType<T extends TrustedDeviceAggregateArgs> = {
        [P in keyof T & keyof AggregateTrustedDevice]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTrustedDevice[P]>
      : GetScalarType<T[P], AggregateTrustedDevice[P]>
  }




  export type TrustedDeviceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TrustedDeviceWhereInput
    orderBy?: TrustedDeviceOrderByWithAggregationInput | TrustedDeviceOrderByWithAggregationInput[]
    by: TrustedDeviceScalarFieldEnum[] | TrustedDeviceScalarFieldEnum
    having?: TrustedDeviceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TrustedDeviceCountAggregateInputType | true
    _min?: TrustedDeviceMinAggregateInputType
    _max?: TrustedDeviceMaxAggregateInputType
  }

  export type TrustedDeviceGroupByOutputType = {
    id: string
    userId: string
    deviceFingerprintHash: string
    browser: string | null
    os: string | null
    userAgent: string
    lastIp: string
    coarseLocation: string | null
    isInitialSignupDevice: boolean
    isRevoked: boolean
    lastSeenAt: Date
    trustedUntil: Date
    createdAt: Date
    _count: TrustedDeviceCountAggregateOutputType | null
    _min: TrustedDeviceMinAggregateOutputType | null
    _max: TrustedDeviceMaxAggregateOutputType | null
  }

  type GetTrustedDeviceGroupByPayload<T extends TrustedDeviceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TrustedDeviceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TrustedDeviceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TrustedDeviceGroupByOutputType[P]>
            : GetScalarType<T[P], TrustedDeviceGroupByOutputType[P]>
        }
      >
    >


  export type TrustedDeviceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    deviceFingerprintHash?: boolean
    browser?: boolean
    os?: boolean
    userAgent?: boolean
    lastIp?: boolean
    coarseLocation?: boolean
    isInitialSignupDevice?: boolean
    isRevoked?: boolean
    lastSeenAt?: boolean
    trustedUntil?: boolean
    createdAt?: boolean
    user?: boolean | IdentifierDefaultArgs<ExtArgs>
    sessions?: boolean | TrustedDevice$sessionsArgs<ExtArgs>
    _count?: boolean | TrustedDeviceCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["trustedDevice"]>

  export type TrustedDeviceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    deviceFingerprintHash?: boolean
    browser?: boolean
    os?: boolean
    userAgent?: boolean
    lastIp?: boolean
    coarseLocation?: boolean
    isInitialSignupDevice?: boolean
    isRevoked?: boolean
    lastSeenAt?: boolean
    trustedUntil?: boolean
    createdAt?: boolean
    user?: boolean | IdentifierDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["trustedDevice"]>

  export type TrustedDeviceSelectScalar = {
    id?: boolean
    userId?: boolean
    deviceFingerprintHash?: boolean
    browser?: boolean
    os?: boolean
    userAgent?: boolean
    lastIp?: boolean
    coarseLocation?: boolean
    isInitialSignupDevice?: boolean
    isRevoked?: boolean
    lastSeenAt?: boolean
    trustedUntil?: boolean
    createdAt?: boolean
  }

  export type TrustedDeviceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | IdentifierDefaultArgs<ExtArgs>
    sessions?: boolean | TrustedDevice$sessionsArgs<ExtArgs>
    _count?: boolean | TrustedDeviceCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TrustedDeviceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | IdentifierDefaultArgs<ExtArgs>
  }

  export type $TrustedDevicePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "TrustedDevice"
    objects: {
      user: Prisma.$IdentifierPayload<ExtArgs>
      sessions: Prisma.$UserSessionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      deviceFingerprintHash: string
      browser: string | null
      os: string | null
      userAgent: string
      lastIp: string
      coarseLocation: string | null
      isInitialSignupDevice: boolean
      isRevoked: boolean
      lastSeenAt: Date
      trustedUntil: Date
      createdAt: Date
    }, ExtArgs["result"]["trustedDevice"]>
    composites: {}
  }

  type TrustedDeviceGetPayload<S extends boolean | null | undefined | TrustedDeviceDefaultArgs> = $Result.GetResult<Prisma.$TrustedDevicePayload, S>

  type TrustedDeviceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<TrustedDeviceFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: TrustedDeviceCountAggregateInputType | true
    }

  export interface TrustedDeviceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['TrustedDevice'], meta: { name: 'TrustedDevice' } }
    /**
     * Find zero or one TrustedDevice that matches the filter.
     * @param {TrustedDeviceFindUniqueArgs} args - Arguments to find a TrustedDevice
     * @example
     * // Get one TrustedDevice
     * const trustedDevice = await prisma.trustedDevice.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TrustedDeviceFindUniqueArgs>(args: SelectSubset<T, TrustedDeviceFindUniqueArgs<ExtArgs>>): Prisma__TrustedDeviceClient<$Result.GetResult<Prisma.$TrustedDevicePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one TrustedDevice that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {TrustedDeviceFindUniqueOrThrowArgs} args - Arguments to find a TrustedDevice
     * @example
     * // Get one TrustedDevice
     * const trustedDevice = await prisma.trustedDevice.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TrustedDeviceFindUniqueOrThrowArgs>(args: SelectSubset<T, TrustedDeviceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TrustedDeviceClient<$Result.GetResult<Prisma.$TrustedDevicePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first TrustedDevice that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TrustedDeviceFindFirstArgs} args - Arguments to find a TrustedDevice
     * @example
     * // Get one TrustedDevice
     * const trustedDevice = await prisma.trustedDevice.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TrustedDeviceFindFirstArgs>(args?: SelectSubset<T, TrustedDeviceFindFirstArgs<ExtArgs>>): Prisma__TrustedDeviceClient<$Result.GetResult<Prisma.$TrustedDevicePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first TrustedDevice that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TrustedDeviceFindFirstOrThrowArgs} args - Arguments to find a TrustedDevice
     * @example
     * // Get one TrustedDevice
     * const trustedDevice = await prisma.trustedDevice.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TrustedDeviceFindFirstOrThrowArgs>(args?: SelectSubset<T, TrustedDeviceFindFirstOrThrowArgs<ExtArgs>>): Prisma__TrustedDeviceClient<$Result.GetResult<Prisma.$TrustedDevicePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more TrustedDevices that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TrustedDeviceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TrustedDevices
     * const trustedDevices = await prisma.trustedDevice.findMany()
     * 
     * // Get first 10 TrustedDevices
     * const trustedDevices = await prisma.trustedDevice.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const trustedDeviceWithIdOnly = await prisma.trustedDevice.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TrustedDeviceFindManyArgs>(args?: SelectSubset<T, TrustedDeviceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TrustedDevicePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a TrustedDevice.
     * @param {TrustedDeviceCreateArgs} args - Arguments to create a TrustedDevice.
     * @example
     * // Create one TrustedDevice
     * const TrustedDevice = await prisma.trustedDevice.create({
     *   data: {
     *     // ... data to create a TrustedDevice
     *   }
     * })
     * 
     */
    create<T extends TrustedDeviceCreateArgs>(args: SelectSubset<T, TrustedDeviceCreateArgs<ExtArgs>>): Prisma__TrustedDeviceClient<$Result.GetResult<Prisma.$TrustedDevicePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many TrustedDevices.
     * @param {TrustedDeviceCreateManyArgs} args - Arguments to create many TrustedDevices.
     * @example
     * // Create many TrustedDevices
     * const trustedDevice = await prisma.trustedDevice.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TrustedDeviceCreateManyArgs>(args?: SelectSubset<T, TrustedDeviceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many TrustedDevices and returns the data saved in the database.
     * @param {TrustedDeviceCreateManyAndReturnArgs} args - Arguments to create many TrustedDevices.
     * @example
     * // Create many TrustedDevices
     * const trustedDevice = await prisma.trustedDevice.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many TrustedDevices and only return the `id`
     * const trustedDeviceWithIdOnly = await prisma.trustedDevice.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TrustedDeviceCreateManyAndReturnArgs>(args?: SelectSubset<T, TrustedDeviceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TrustedDevicePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a TrustedDevice.
     * @param {TrustedDeviceDeleteArgs} args - Arguments to delete one TrustedDevice.
     * @example
     * // Delete one TrustedDevice
     * const TrustedDevice = await prisma.trustedDevice.delete({
     *   where: {
     *     // ... filter to delete one TrustedDevice
     *   }
     * })
     * 
     */
    delete<T extends TrustedDeviceDeleteArgs>(args: SelectSubset<T, TrustedDeviceDeleteArgs<ExtArgs>>): Prisma__TrustedDeviceClient<$Result.GetResult<Prisma.$TrustedDevicePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one TrustedDevice.
     * @param {TrustedDeviceUpdateArgs} args - Arguments to update one TrustedDevice.
     * @example
     * // Update one TrustedDevice
     * const trustedDevice = await prisma.trustedDevice.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TrustedDeviceUpdateArgs>(args: SelectSubset<T, TrustedDeviceUpdateArgs<ExtArgs>>): Prisma__TrustedDeviceClient<$Result.GetResult<Prisma.$TrustedDevicePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more TrustedDevices.
     * @param {TrustedDeviceDeleteManyArgs} args - Arguments to filter TrustedDevices to delete.
     * @example
     * // Delete a few TrustedDevices
     * const { count } = await prisma.trustedDevice.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TrustedDeviceDeleteManyArgs>(args?: SelectSubset<T, TrustedDeviceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more TrustedDevices.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TrustedDeviceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TrustedDevices
     * const trustedDevice = await prisma.trustedDevice.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TrustedDeviceUpdateManyArgs>(args: SelectSubset<T, TrustedDeviceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one TrustedDevice.
     * @param {TrustedDeviceUpsertArgs} args - Arguments to update or create a TrustedDevice.
     * @example
     * // Update or create a TrustedDevice
     * const trustedDevice = await prisma.trustedDevice.upsert({
     *   create: {
     *     // ... data to create a TrustedDevice
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TrustedDevice we want to update
     *   }
     * })
     */
    upsert<T extends TrustedDeviceUpsertArgs>(args: SelectSubset<T, TrustedDeviceUpsertArgs<ExtArgs>>): Prisma__TrustedDeviceClient<$Result.GetResult<Prisma.$TrustedDevicePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of TrustedDevices.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TrustedDeviceCountArgs} args - Arguments to filter TrustedDevices to count.
     * @example
     * // Count the number of TrustedDevices
     * const count = await prisma.trustedDevice.count({
     *   where: {
     *     // ... the filter for the TrustedDevices we want to count
     *   }
     * })
    **/
    count<T extends TrustedDeviceCountArgs>(
      args?: Subset<T, TrustedDeviceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TrustedDeviceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a TrustedDevice.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TrustedDeviceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TrustedDeviceAggregateArgs>(args: Subset<T, TrustedDeviceAggregateArgs>): Prisma.PrismaPromise<GetTrustedDeviceAggregateType<T>>

    /**
     * Group by TrustedDevice.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TrustedDeviceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TrustedDeviceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TrustedDeviceGroupByArgs['orderBy'] }
        : { orderBy?: TrustedDeviceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TrustedDeviceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTrustedDeviceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the TrustedDevice model
   */
  readonly fields: TrustedDeviceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for TrustedDevice.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TrustedDeviceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends IdentifierDefaultArgs<ExtArgs> = {}>(args?: Subset<T, IdentifierDefaultArgs<ExtArgs>>): Prisma__IdentifierClient<$Result.GetResult<Prisma.$IdentifierPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    sessions<T extends TrustedDevice$sessionsArgs<ExtArgs> = {}>(args?: Subset<T, TrustedDevice$sessionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the TrustedDevice model
   */ 
  interface TrustedDeviceFieldRefs {
    readonly id: FieldRef<"TrustedDevice", 'String'>
    readonly userId: FieldRef<"TrustedDevice", 'String'>
    readonly deviceFingerprintHash: FieldRef<"TrustedDevice", 'String'>
    readonly browser: FieldRef<"TrustedDevice", 'String'>
    readonly os: FieldRef<"TrustedDevice", 'String'>
    readonly userAgent: FieldRef<"TrustedDevice", 'String'>
    readonly lastIp: FieldRef<"TrustedDevice", 'String'>
    readonly coarseLocation: FieldRef<"TrustedDevice", 'String'>
    readonly isInitialSignupDevice: FieldRef<"TrustedDevice", 'Boolean'>
    readonly isRevoked: FieldRef<"TrustedDevice", 'Boolean'>
    readonly lastSeenAt: FieldRef<"TrustedDevice", 'DateTime'>
    readonly trustedUntil: FieldRef<"TrustedDevice", 'DateTime'>
    readonly createdAt: FieldRef<"TrustedDevice", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * TrustedDevice findUnique
   */
  export type TrustedDeviceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrustedDevice
     */
    select?: TrustedDeviceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TrustedDeviceInclude<ExtArgs> | null
    /**
     * Filter, which TrustedDevice to fetch.
     */
    where: TrustedDeviceWhereUniqueInput
  }

  /**
   * TrustedDevice findUniqueOrThrow
   */
  export type TrustedDeviceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrustedDevice
     */
    select?: TrustedDeviceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TrustedDeviceInclude<ExtArgs> | null
    /**
     * Filter, which TrustedDevice to fetch.
     */
    where: TrustedDeviceWhereUniqueInput
  }

  /**
   * TrustedDevice findFirst
   */
  export type TrustedDeviceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrustedDevice
     */
    select?: TrustedDeviceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TrustedDeviceInclude<ExtArgs> | null
    /**
     * Filter, which TrustedDevice to fetch.
     */
    where?: TrustedDeviceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TrustedDevices to fetch.
     */
    orderBy?: TrustedDeviceOrderByWithRelationInput | TrustedDeviceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TrustedDevices.
     */
    cursor?: TrustedDeviceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TrustedDevices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TrustedDevices.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TrustedDevices.
     */
    distinct?: TrustedDeviceScalarFieldEnum | TrustedDeviceScalarFieldEnum[]
  }

  /**
   * TrustedDevice findFirstOrThrow
   */
  export type TrustedDeviceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrustedDevice
     */
    select?: TrustedDeviceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TrustedDeviceInclude<ExtArgs> | null
    /**
     * Filter, which TrustedDevice to fetch.
     */
    where?: TrustedDeviceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TrustedDevices to fetch.
     */
    orderBy?: TrustedDeviceOrderByWithRelationInput | TrustedDeviceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for TrustedDevices.
     */
    cursor?: TrustedDeviceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TrustedDevices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TrustedDevices.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of TrustedDevices.
     */
    distinct?: TrustedDeviceScalarFieldEnum | TrustedDeviceScalarFieldEnum[]
  }

  /**
   * TrustedDevice findMany
   */
  export type TrustedDeviceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrustedDevice
     */
    select?: TrustedDeviceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TrustedDeviceInclude<ExtArgs> | null
    /**
     * Filter, which TrustedDevices to fetch.
     */
    where?: TrustedDeviceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of TrustedDevices to fetch.
     */
    orderBy?: TrustedDeviceOrderByWithRelationInput | TrustedDeviceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing TrustedDevices.
     */
    cursor?: TrustedDeviceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` TrustedDevices from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` TrustedDevices.
     */
    skip?: number
    distinct?: TrustedDeviceScalarFieldEnum | TrustedDeviceScalarFieldEnum[]
  }

  /**
   * TrustedDevice create
   */
  export type TrustedDeviceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrustedDevice
     */
    select?: TrustedDeviceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TrustedDeviceInclude<ExtArgs> | null
    /**
     * The data needed to create a TrustedDevice.
     */
    data: XOR<TrustedDeviceCreateInput, TrustedDeviceUncheckedCreateInput>
  }

  /**
   * TrustedDevice createMany
   */
  export type TrustedDeviceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many TrustedDevices.
     */
    data: TrustedDeviceCreateManyInput | TrustedDeviceCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * TrustedDevice createManyAndReturn
   */
  export type TrustedDeviceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrustedDevice
     */
    select?: TrustedDeviceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many TrustedDevices.
     */
    data: TrustedDeviceCreateManyInput | TrustedDeviceCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TrustedDeviceIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * TrustedDevice update
   */
  export type TrustedDeviceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrustedDevice
     */
    select?: TrustedDeviceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TrustedDeviceInclude<ExtArgs> | null
    /**
     * The data needed to update a TrustedDevice.
     */
    data: XOR<TrustedDeviceUpdateInput, TrustedDeviceUncheckedUpdateInput>
    /**
     * Choose, which TrustedDevice to update.
     */
    where: TrustedDeviceWhereUniqueInput
  }

  /**
   * TrustedDevice updateMany
   */
  export type TrustedDeviceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update TrustedDevices.
     */
    data: XOR<TrustedDeviceUpdateManyMutationInput, TrustedDeviceUncheckedUpdateManyInput>
    /**
     * Filter which TrustedDevices to update
     */
    where?: TrustedDeviceWhereInput
  }

  /**
   * TrustedDevice upsert
   */
  export type TrustedDeviceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrustedDevice
     */
    select?: TrustedDeviceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TrustedDeviceInclude<ExtArgs> | null
    /**
     * The filter to search for the TrustedDevice to update in case it exists.
     */
    where: TrustedDeviceWhereUniqueInput
    /**
     * In case the TrustedDevice found by the `where` argument doesn't exist, create a new TrustedDevice with this data.
     */
    create: XOR<TrustedDeviceCreateInput, TrustedDeviceUncheckedCreateInput>
    /**
     * In case the TrustedDevice was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TrustedDeviceUpdateInput, TrustedDeviceUncheckedUpdateInput>
  }

  /**
   * TrustedDevice delete
   */
  export type TrustedDeviceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrustedDevice
     */
    select?: TrustedDeviceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TrustedDeviceInclude<ExtArgs> | null
    /**
     * Filter which TrustedDevice to delete.
     */
    where: TrustedDeviceWhereUniqueInput
  }

  /**
   * TrustedDevice deleteMany
   */
  export type TrustedDeviceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which TrustedDevices to delete
     */
    where?: TrustedDeviceWhereInput
  }

  /**
   * TrustedDevice.sessions
   */
  export type TrustedDevice$sessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserSession
     */
    select?: UserSessionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserSessionInclude<ExtArgs> | null
    where?: UserSessionWhereInput
    orderBy?: UserSessionOrderByWithRelationInput | UserSessionOrderByWithRelationInput[]
    cursor?: UserSessionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: UserSessionScalarFieldEnum | UserSessionScalarFieldEnum[]
  }

  /**
   * TrustedDevice without action
   */
  export type TrustedDeviceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrustedDevice
     */
    select?: TrustedDeviceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TrustedDeviceInclude<ExtArgs> | null
  }


  /**
   * Model UserSession
   */

  export type AggregateUserSession = {
    _count: UserSessionCountAggregateOutputType | null
    _min: UserSessionMinAggregateOutputType | null
    _max: UserSessionMaxAggregateOutputType | null
  }

  export type UserSessionMinAggregateOutputType = {
    id: string | null
    userId: string | null
    trustedDeviceId: string | null
    familyId: string | null
    clientIp: string | null
    deviceFingerprintHash: string | null
    isActive: boolean | null
    revokedAt: Date | null
    revokeReason: $Enums.SessionRevokeReason | null
    lastActiveAt: Date | null
    expiresAt: Date | null
    createdAt: Date | null
  }

  export type UserSessionMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    trustedDeviceId: string | null
    familyId: string | null
    clientIp: string | null
    deviceFingerprintHash: string | null
    isActive: boolean | null
    revokedAt: Date | null
    revokeReason: $Enums.SessionRevokeReason | null
    lastActiveAt: Date | null
    expiresAt: Date | null
    createdAt: Date | null
  }

  export type UserSessionCountAggregateOutputType = {
    id: number
    userId: number
    trustedDeviceId: number
    familyId: number
    clientIp: number
    deviceFingerprintHash: number
    isActive: number
    revokedAt: number
    revokeReason: number
    lastActiveAt: number
    expiresAt: number
    createdAt: number
    _all: number
  }


  export type UserSessionMinAggregateInputType = {
    id?: true
    userId?: true
    trustedDeviceId?: true
    familyId?: true
    clientIp?: true
    deviceFingerprintHash?: true
    isActive?: true
    revokedAt?: true
    revokeReason?: true
    lastActiveAt?: true
    expiresAt?: true
    createdAt?: true
  }

  export type UserSessionMaxAggregateInputType = {
    id?: true
    userId?: true
    trustedDeviceId?: true
    familyId?: true
    clientIp?: true
    deviceFingerprintHash?: true
    isActive?: true
    revokedAt?: true
    revokeReason?: true
    lastActiveAt?: true
    expiresAt?: true
    createdAt?: true
  }

  export type UserSessionCountAggregateInputType = {
    id?: true
    userId?: true
    trustedDeviceId?: true
    familyId?: true
    clientIp?: true
    deviceFingerprintHash?: true
    isActive?: true
    revokedAt?: true
    revokeReason?: true
    lastActiveAt?: true
    expiresAt?: true
    createdAt?: true
    _all?: true
  }

  export type UserSessionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UserSession to aggregate.
     */
    where?: UserSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserSessions to fetch.
     */
    orderBy?: UserSessionOrderByWithRelationInput | UserSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: UserSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned UserSessions
    **/
    _count?: true | UserSessionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: UserSessionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: UserSessionMaxAggregateInputType
  }

  export type GetUserSessionAggregateType<T extends UserSessionAggregateArgs> = {
        [P in keyof T & keyof AggregateUserSession]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateUserSession[P]>
      : GetScalarType<T[P], AggregateUserSession[P]>
  }




  export type UserSessionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: UserSessionWhereInput
    orderBy?: UserSessionOrderByWithAggregationInput | UserSessionOrderByWithAggregationInput[]
    by: UserSessionScalarFieldEnum[] | UserSessionScalarFieldEnum
    having?: UserSessionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: UserSessionCountAggregateInputType | true
    _min?: UserSessionMinAggregateInputType
    _max?: UserSessionMaxAggregateInputType
  }

  export type UserSessionGroupByOutputType = {
    id: string
    userId: string
    trustedDeviceId: string | null
    familyId: string
    clientIp: string
    deviceFingerprintHash: string
    isActive: boolean
    revokedAt: Date | null
    revokeReason: $Enums.SessionRevokeReason | null
    lastActiveAt: Date
    expiresAt: Date
    createdAt: Date
    _count: UserSessionCountAggregateOutputType | null
    _min: UserSessionMinAggregateOutputType | null
    _max: UserSessionMaxAggregateOutputType | null
  }

  type GetUserSessionGroupByPayload<T extends UserSessionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<UserSessionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof UserSessionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UserSessionGroupByOutputType[P]>
            : GetScalarType<T[P], UserSessionGroupByOutputType[P]>
        }
      >
    >


  export type UserSessionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    trustedDeviceId?: boolean
    familyId?: boolean
    clientIp?: boolean
    deviceFingerprintHash?: boolean
    isActive?: boolean
    revokedAt?: boolean
    revokeReason?: boolean
    lastActiveAt?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    user?: boolean | IdentifierDefaultArgs<ExtArgs>
    trustedDevice?: boolean | UserSession$trustedDeviceArgs<ExtArgs>
    refreshTokens?: boolean | UserSession$refreshTokensArgs<ExtArgs>
    _count?: boolean | UserSessionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["userSession"]>

  export type UserSessionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    trustedDeviceId?: boolean
    familyId?: boolean
    clientIp?: boolean
    deviceFingerprintHash?: boolean
    isActive?: boolean
    revokedAt?: boolean
    revokeReason?: boolean
    lastActiveAt?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    user?: boolean | IdentifierDefaultArgs<ExtArgs>
    trustedDevice?: boolean | UserSession$trustedDeviceArgs<ExtArgs>
  }, ExtArgs["result"]["userSession"]>

  export type UserSessionSelectScalar = {
    id?: boolean
    userId?: boolean
    trustedDeviceId?: boolean
    familyId?: boolean
    clientIp?: boolean
    deviceFingerprintHash?: boolean
    isActive?: boolean
    revokedAt?: boolean
    revokeReason?: boolean
    lastActiveAt?: boolean
    expiresAt?: boolean
    createdAt?: boolean
  }

  export type UserSessionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | IdentifierDefaultArgs<ExtArgs>
    trustedDevice?: boolean | UserSession$trustedDeviceArgs<ExtArgs>
    refreshTokens?: boolean | UserSession$refreshTokensArgs<ExtArgs>
    _count?: boolean | UserSessionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type UserSessionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | IdentifierDefaultArgs<ExtArgs>
    trustedDevice?: boolean | UserSession$trustedDeviceArgs<ExtArgs>
  }

  export type $UserSessionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "UserSession"
    objects: {
      user: Prisma.$IdentifierPayload<ExtArgs>
      trustedDevice: Prisma.$TrustedDevicePayload<ExtArgs> | null
      refreshTokens: Prisma.$RefreshTokenPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      trustedDeviceId: string | null
      familyId: string
      clientIp: string
      deviceFingerprintHash: string
      isActive: boolean
      revokedAt: Date | null
      revokeReason: $Enums.SessionRevokeReason | null
      lastActiveAt: Date
      expiresAt: Date
      createdAt: Date
    }, ExtArgs["result"]["userSession"]>
    composites: {}
  }

  type UserSessionGetPayload<S extends boolean | null | undefined | UserSessionDefaultArgs> = $Result.GetResult<Prisma.$UserSessionPayload, S>

  type UserSessionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<UserSessionFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: UserSessionCountAggregateInputType | true
    }

  export interface UserSessionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['UserSession'], meta: { name: 'UserSession' } }
    /**
     * Find zero or one UserSession that matches the filter.
     * @param {UserSessionFindUniqueArgs} args - Arguments to find a UserSession
     * @example
     * // Get one UserSession
     * const userSession = await prisma.userSession.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserSessionFindUniqueArgs>(args: SelectSubset<T, UserSessionFindUniqueArgs<ExtArgs>>): Prisma__UserSessionClient<$Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one UserSession that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {UserSessionFindUniqueOrThrowArgs} args - Arguments to find a UserSession
     * @example
     * // Get one UserSession
     * const userSession = await prisma.userSession.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserSessionFindUniqueOrThrowArgs>(args: SelectSubset<T, UserSessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__UserSessionClient<$Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first UserSession that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserSessionFindFirstArgs} args - Arguments to find a UserSession
     * @example
     * // Get one UserSession
     * const userSession = await prisma.userSession.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserSessionFindFirstArgs>(args?: SelectSubset<T, UserSessionFindFirstArgs<ExtArgs>>): Prisma__UserSessionClient<$Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first UserSession that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserSessionFindFirstOrThrowArgs} args - Arguments to find a UserSession
     * @example
     * // Get one UserSession
     * const userSession = await prisma.userSession.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserSessionFindFirstOrThrowArgs>(args?: SelectSubset<T, UserSessionFindFirstOrThrowArgs<ExtArgs>>): Prisma__UserSessionClient<$Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more UserSessions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserSessionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all UserSessions
     * const userSessions = await prisma.userSession.findMany()
     * 
     * // Get first 10 UserSessions
     * const userSessions = await prisma.userSession.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const userSessionWithIdOnly = await prisma.userSession.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends UserSessionFindManyArgs>(args?: SelectSubset<T, UserSessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a UserSession.
     * @param {UserSessionCreateArgs} args - Arguments to create a UserSession.
     * @example
     * // Create one UserSession
     * const UserSession = await prisma.userSession.create({
     *   data: {
     *     // ... data to create a UserSession
     *   }
     * })
     * 
     */
    create<T extends UserSessionCreateArgs>(args: SelectSubset<T, UserSessionCreateArgs<ExtArgs>>): Prisma__UserSessionClient<$Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many UserSessions.
     * @param {UserSessionCreateManyArgs} args - Arguments to create many UserSessions.
     * @example
     * // Create many UserSessions
     * const userSession = await prisma.userSession.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends UserSessionCreateManyArgs>(args?: SelectSubset<T, UserSessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many UserSessions and returns the data saved in the database.
     * @param {UserSessionCreateManyAndReturnArgs} args - Arguments to create many UserSessions.
     * @example
     * // Create many UserSessions
     * const userSession = await prisma.userSession.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many UserSessions and only return the `id`
     * const userSessionWithIdOnly = await prisma.userSession.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends UserSessionCreateManyAndReturnArgs>(args?: SelectSubset<T, UserSessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a UserSession.
     * @param {UserSessionDeleteArgs} args - Arguments to delete one UserSession.
     * @example
     * // Delete one UserSession
     * const UserSession = await prisma.userSession.delete({
     *   where: {
     *     // ... filter to delete one UserSession
     *   }
     * })
     * 
     */
    delete<T extends UserSessionDeleteArgs>(args: SelectSubset<T, UserSessionDeleteArgs<ExtArgs>>): Prisma__UserSessionClient<$Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one UserSession.
     * @param {UserSessionUpdateArgs} args - Arguments to update one UserSession.
     * @example
     * // Update one UserSession
     * const userSession = await prisma.userSession.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends UserSessionUpdateArgs>(args: SelectSubset<T, UserSessionUpdateArgs<ExtArgs>>): Prisma__UserSessionClient<$Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more UserSessions.
     * @param {UserSessionDeleteManyArgs} args - Arguments to filter UserSessions to delete.
     * @example
     * // Delete a few UserSessions
     * const { count } = await prisma.userSession.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends UserSessionDeleteManyArgs>(args?: SelectSubset<T, UserSessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more UserSessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserSessionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many UserSessions
     * const userSession = await prisma.userSession.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends UserSessionUpdateManyArgs>(args: SelectSubset<T, UserSessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one UserSession.
     * @param {UserSessionUpsertArgs} args - Arguments to update or create a UserSession.
     * @example
     * // Update or create a UserSession
     * const userSession = await prisma.userSession.upsert({
     *   create: {
     *     // ... data to create a UserSession
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the UserSession we want to update
     *   }
     * })
     */
    upsert<T extends UserSessionUpsertArgs>(args: SelectSubset<T, UserSessionUpsertArgs<ExtArgs>>): Prisma__UserSessionClient<$Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of UserSessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserSessionCountArgs} args - Arguments to filter UserSessions to count.
     * @example
     * // Count the number of UserSessions
     * const count = await prisma.userSession.count({
     *   where: {
     *     // ... the filter for the UserSessions we want to count
     *   }
     * })
    **/
    count<T extends UserSessionCountArgs>(
      args?: Subset<T, UserSessionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], UserSessionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a UserSession.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserSessionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserSessionAggregateArgs>(args: Subset<T, UserSessionAggregateArgs>): Prisma.PrismaPromise<GetUserSessionAggregateType<T>>

    /**
     * Group by UserSession.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserSessionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends UserSessionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UserSessionGroupByArgs['orderBy'] }
        : { orderBy?: UserSessionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, UserSessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the UserSession model
   */
  readonly fields: UserSessionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for UserSession.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UserSessionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends IdentifierDefaultArgs<ExtArgs> = {}>(args?: Subset<T, IdentifierDefaultArgs<ExtArgs>>): Prisma__IdentifierClient<$Result.GetResult<Prisma.$IdentifierPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    trustedDevice<T extends UserSession$trustedDeviceArgs<ExtArgs> = {}>(args?: Subset<T, UserSession$trustedDeviceArgs<ExtArgs>>): Prisma__TrustedDeviceClient<$Result.GetResult<Prisma.$TrustedDevicePayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    refreshTokens<T extends UserSession$refreshTokensArgs<ExtArgs> = {}>(args?: Subset<T, UserSession$refreshTokensArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the UserSession model
   */ 
  interface UserSessionFieldRefs {
    readonly id: FieldRef<"UserSession", 'String'>
    readonly userId: FieldRef<"UserSession", 'String'>
    readonly trustedDeviceId: FieldRef<"UserSession", 'String'>
    readonly familyId: FieldRef<"UserSession", 'String'>
    readonly clientIp: FieldRef<"UserSession", 'String'>
    readonly deviceFingerprintHash: FieldRef<"UserSession", 'String'>
    readonly isActive: FieldRef<"UserSession", 'Boolean'>
    readonly revokedAt: FieldRef<"UserSession", 'DateTime'>
    readonly revokeReason: FieldRef<"UserSession", 'SessionRevokeReason'>
    readonly lastActiveAt: FieldRef<"UserSession", 'DateTime'>
    readonly expiresAt: FieldRef<"UserSession", 'DateTime'>
    readonly createdAt: FieldRef<"UserSession", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * UserSession findUnique
   */
  export type UserSessionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserSession
     */
    select?: UserSessionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserSessionInclude<ExtArgs> | null
    /**
     * Filter, which UserSession to fetch.
     */
    where: UserSessionWhereUniqueInput
  }

  /**
   * UserSession findUniqueOrThrow
   */
  export type UserSessionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserSession
     */
    select?: UserSessionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserSessionInclude<ExtArgs> | null
    /**
     * Filter, which UserSession to fetch.
     */
    where: UserSessionWhereUniqueInput
  }

  /**
   * UserSession findFirst
   */
  export type UserSessionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserSession
     */
    select?: UserSessionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserSessionInclude<ExtArgs> | null
    /**
     * Filter, which UserSession to fetch.
     */
    where?: UserSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserSessions to fetch.
     */
    orderBy?: UserSessionOrderByWithRelationInput | UserSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UserSessions.
     */
    cursor?: UserSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UserSessions.
     */
    distinct?: UserSessionScalarFieldEnum | UserSessionScalarFieldEnum[]
  }

  /**
   * UserSession findFirstOrThrow
   */
  export type UserSessionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserSession
     */
    select?: UserSessionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserSessionInclude<ExtArgs> | null
    /**
     * Filter, which UserSession to fetch.
     */
    where?: UserSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserSessions to fetch.
     */
    orderBy?: UserSessionOrderByWithRelationInput | UserSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for UserSessions.
     */
    cursor?: UserSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of UserSessions.
     */
    distinct?: UserSessionScalarFieldEnum | UserSessionScalarFieldEnum[]
  }

  /**
   * UserSession findMany
   */
  export type UserSessionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserSession
     */
    select?: UserSessionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserSessionInclude<ExtArgs> | null
    /**
     * Filter, which UserSessions to fetch.
     */
    where?: UserSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of UserSessions to fetch.
     */
    orderBy?: UserSessionOrderByWithRelationInput | UserSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing UserSessions.
     */
    cursor?: UserSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` UserSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` UserSessions.
     */
    skip?: number
    distinct?: UserSessionScalarFieldEnum | UserSessionScalarFieldEnum[]
  }

  /**
   * UserSession create
   */
  export type UserSessionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserSession
     */
    select?: UserSessionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserSessionInclude<ExtArgs> | null
    /**
     * The data needed to create a UserSession.
     */
    data: XOR<UserSessionCreateInput, UserSessionUncheckedCreateInput>
  }

  /**
   * UserSession createMany
   */
  export type UserSessionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many UserSessions.
     */
    data: UserSessionCreateManyInput | UserSessionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * UserSession createManyAndReturn
   */
  export type UserSessionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserSession
     */
    select?: UserSessionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many UserSessions.
     */
    data: UserSessionCreateManyInput | UserSessionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserSessionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * UserSession update
   */
  export type UserSessionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserSession
     */
    select?: UserSessionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserSessionInclude<ExtArgs> | null
    /**
     * The data needed to update a UserSession.
     */
    data: XOR<UserSessionUpdateInput, UserSessionUncheckedUpdateInput>
    /**
     * Choose, which UserSession to update.
     */
    where: UserSessionWhereUniqueInput
  }

  /**
   * UserSession updateMany
   */
  export type UserSessionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update UserSessions.
     */
    data: XOR<UserSessionUpdateManyMutationInput, UserSessionUncheckedUpdateManyInput>
    /**
     * Filter which UserSessions to update
     */
    where?: UserSessionWhereInput
  }

  /**
   * UserSession upsert
   */
  export type UserSessionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserSession
     */
    select?: UserSessionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserSessionInclude<ExtArgs> | null
    /**
     * The filter to search for the UserSession to update in case it exists.
     */
    where: UserSessionWhereUniqueInput
    /**
     * In case the UserSession found by the `where` argument doesn't exist, create a new UserSession with this data.
     */
    create: XOR<UserSessionCreateInput, UserSessionUncheckedCreateInput>
    /**
     * In case the UserSession was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UserSessionUpdateInput, UserSessionUncheckedUpdateInput>
  }

  /**
   * UserSession delete
   */
  export type UserSessionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserSession
     */
    select?: UserSessionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserSessionInclude<ExtArgs> | null
    /**
     * Filter which UserSession to delete.
     */
    where: UserSessionWhereUniqueInput
  }

  /**
   * UserSession deleteMany
   */
  export type UserSessionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which UserSessions to delete
     */
    where?: UserSessionWhereInput
  }

  /**
   * UserSession.trustedDevice
   */
  export type UserSession$trustedDeviceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TrustedDevice
     */
    select?: TrustedDeviceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TrustedDeviceInclude<ExtArgs> | null
    where?: TrustedDeviceWhereInput
  }

  /**
   * UserSession.refreshTokens
   */
  export type UserSession$refreshTokensArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    where?: RefreshTokenWhereInput
    orderBy?: RefreshTokenOrderByWithRelationInput | RefreshTokenOrderByWithRelationInput[]
    cursor?: RefreshTokenWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RefreshTokenScalarFieldEnum | RefreshTokenScalarFieldEnum[]
  }

  /**
   * UserSession without action
   */
  export type UserSessionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserSession
     */
    select?: UserSessionSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UserSessionInclude<ExtArgs> | null
  }


  /**
   * Model RefreshToken
   */

  export type AggregateRefreshToken = {
    _count: RefreshTokenCountAggregateOutputType | null
    _min: RefreshTokenMinAggregateOutputType | null
    _max: RefreshTokenMaxAggregateOutputType | null
  }

  export type RefreshTokenMinAggregateOutputType = {
    id: string | null
    sessionId: string | null
    userId: string | null
    familyId: string | null
    tokenHash: string | null
    parentTokenId: string | null
    isRevoked: boolean | null
    usedAt: Date | null
    revokedAt: Date | null
    expiresAt: Date | null
    createdAt: Date | null
  }

  export type RefreshTokenMaxAggregateOutputType = {
    id: string | null
    sessionId: string | null
    userId: string | null
    familyId: string | null
    tokenHash: string | null
    parentTokenId: string | null
    isRevoked: boolean | null
    usedAt: Date | null
    revokedAt: Date | null
    expiresAt: Date | null
    createdAt: Date | null
  }

  export type RefreshTokenCountAggregateOutputType = {
    id: number
    sessionId: number
    userId: number
    familyId: number
    tokenHash: number
    parentTokenId: number
    isRevoked: number
    usedAt: number
    revokedAt: number
    expiresAt: number
    createdAt: number
    _all: number
  }


  export type RefreshTokenMinAggregateInputType = {
    id?: true
    sessionId?: true
    userId?: true
    familyId?: true
    tokenHash?: true
    parentTokenId?: true
    isRevoked?: true
    usedAt?: true
    revokedAt?: true
    expiresAt?: true
    createdAt?: true
  }

  export type RefreshTokenMaxAggregateInputType = {
    id?: true
    sessionId?: true
    userId?: true
    familyId?: true
    tokenHash?: true
    parentTokenId?: true
    isRevoked?: true
    usedAt?: true
    revokedAt?: true
    expiresAt?: true
    createdAt?: true
  }

  export type RefreshTokenCountAggregateInputType = {
    id?: true
    sessionId?: true
    userId?: true
    familyId?: true
    tokenHash?: true
    parentTokenId?: true
    isRevoked?: true
    usedAt?: true
    revokedAt?: true
    expiresAt?: true
    createdAt?: true
    _all?: true
  }

  export type RefreshTokenAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RefreshToken to aggregate.
     */
    where?: RefreshTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefreshTokens to fetch.
     */
    orderBy?: RefreshTokenOrderByWithRelationInput | RefreshTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RefreshTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefreshTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefreshTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned RefreshTokens
    **/
    _count?: true | RefreshTokenCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RefreshTokenMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RefreshTokenMaxAggregateInputType
  }

  export type GetRefreshTokenAggregateType<T extends RefreshTokenAggregateArgs> = {
        [P in keyof T & keyof AggregateRefreshToken]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRefreshToken[P]>
      : GetScalarType<T[P], AggregateRefreshToken[P]>
  }




  export type RefreshTokenGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RefreshTokenWhereInput
    orderBy?: RefreshTokenOrderByWithAggregationInput | RefreshTokenOrderByWithAggregationInput[]
    by: RefreshTokenScalarFieldEnum[] | RefreshTokenScalarFieldEnum
    having?: RefreshTokenScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RefreshTokenCountAggregateInputType | true
    _min?: RefreshTokenMinAggregateInputType
    _max?: RefreshTokenMaxAggregateInputType
  }

  export type RefreshTokenGroupByOutputType = {
    id: string
    sessionId: string
    userId: string
    familyId: string
    tokenHash: string
    parentTokenId: string | null
    isRevoked: boolean
    usedAt: Date | null
    revokedAt: Date | null
    expiresAt: Date
    createdAt: Date
    _count: RefreshTokenCountAggregateOutputType | null
    _min: RefreshTokenMinAggregateOutputType | null
    _max: RefreshTokenMaxAggregateOutputType | null
  }

  type GetRefreshTokenGroupByPayload<T extends RefreshTokenGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RefreshTokenGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RefreshTokenGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RefreshTokenGroupByOutputType[P]>
            : GetScalarType<T[P], RefreshTokenGroupByOutputType[P]>
        }
      >
    >


  export type RefreshTokenSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sessionId?: boolean
    userId?: boolean
    familyId?: boolean
    tokenHash?: boolean
    parentTokenId?: boolean
    isRevoked?: boolean
    usedAt?: boolean
    revokedAt?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    session?: boolean | UserSessionDefaultArgs<ExtArgs>
    user?: boolean | IdentifierDefaultArgs<ExtArgs>
    parent?: boolean | RefreshToken$parentArgs<ExtArgs>
    children?: boolean | RefreshToken$childrenArgs<ExtArgs>
    _count?: boolean | RefreshTokenCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["refreshToken"]>

  export type RefreshTokenSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sessionId?: boolean
    userId?: boolean
    familyId?: boolean
    tokenHash?: boolean
    parentTokenId?: boolean
    isRevoked?: boolean
    usedAt?: boolean
    revokedAt?: boolean
    expiresAt?: boolean
    createdAt?: boolean
    session?: boolean | UserSessionDefaultArgs<ExtArgs>
    user?: boolean | IdentifierDefaultArgs<ExtArgs>
    parent?: boolean | RefreshToken$parentArgs<ExtArgs>
  }, ExtArgs["result"]["refreshToken"]>

  export type RefreshTokenSelectScalar = {
    id?: boolean
    sessionId?: boolean
    userId?: boolean
    familyId?: boolean
    tokenHash?: boolean
    parentTokenId?: boolean
    isRevoked?: boolean
    usedAt?: boolean
    revokedAt?: boolean
    expiresAt?: boolean
    createdAt?: boolean
  }

  export type RefreshTokenInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    session?: boolean | UserSessionDefaultArgs<ExtArgs>
    user?: boolean | IdentifierDefaultArgs<ExtArgs>
    parent?: boolean | RefreshToken$parentArgs<ExtArgs>
    children?: boolean | RefreshToken$childrenArgs<ExtArgs>
    _count?: boolean | RefreshTokenCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RefreshTokenIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    session?: boolean | UserSessionDefaultArgs<ExtArgs>
    user?: boolean | IdentifierDefaultArgs<ExtArgs>
    parent?: boolean | RefreshToken$parentArgs<ExtArgs>
  }

  export type $RefreshTokenPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "RefreshToken"
    objects: {
      session: Prisma.$UserSessionPayload<ExtArgs>
      user: Prisma.$IdentifierPayload<ExtArgs>
      parent: Prisma.$RefreshTokenPayload<ExtArgs> | null
      children: Prisma.$RefreshTokenPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      sessionId: string
      userId: string
      familyId: string
      tokenHash: string
      parentTokenId: string | null
      isRevoked: boolean
      usedAt: Date | null
      revokedAt: Date | null
      expiresAt: Date
      createdAt: Date
    }, ExtArgs["result"]["refreshToken"]>
    composites: {}
  }

  type RefreshTokenGetPayload<S extends boolean | null | undefined | RefreshTokenDefaultArgs> = $Result.GetResult<Prisma.$RefreshTokenPayload, S>

  type RefreshTokenCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<RefreshTokenFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: RefreshTokenCountAggregateInputType | true
    }

  export interface RefreshTokenDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['RefreshToken'], meta: { name: 'RefreshToken' } }
    /**
     * Find zero or one RefreshToken that matches the filter.
     * @param {RefreshTokenFindUniqueArgs} args - Arguments to find a RefreshToken
     * @example
     * // Get one RefreshToken
     * const refreshToken = await prisma.refreshToken.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RefreshTokenFindUniqueArgs>(args: SelectSubset<T, RefreshTokenFindUniqueArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one RefreshToken that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {RefreshTokenFindUniqueOrThrowArgs} args - Arguments to find a RefreshToken
     * @example
     * // Get one RefreshToken
     * const refreshToken = await prisma.refreshToken.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RefreshTokenFindUniqueOrThrowArgs>(args: SelectSubset<T, RefreshTokenFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first RefreshToken that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenFindFirstArgs} args - Arguments to find a RefreshToken
     * @example
     * // Get one RefreshToken
     * const refreshToken = await prisma.refreshToken.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RefreshTokenFindFirstArgs>(args?: SelectSubset<T, RefreshTokenFindFirstArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first RefreshToken that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenFindFirstOrThrowArgs} args - Arguments to find a RefreshToken
     * @example
     * // Get one RefreshToken
     * const refreshToken = await prisma.refreshToken.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RefreshTokenFindFirstOrThrowArgs>(args?: SelectSubset<T, RefreshTokenFindFirstOrThrowArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more RefreshTokens that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RefreshTokens
     * const refreshTokens = await prisma.refreshToken.findMany()
     * 
     * // Get first 10 RefreshTokens
     * const refreshTokens = await prisma.refreshToken.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const refreshTokenWithIdOnly = await prisma.refreshToken.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RefreshTokenFindManyArgs>(args?: SelectSubset<T, RefreshTokenFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a RefreshToken.
     * @param {RefreshTokenCreateArgs} args - Arguments to create a RefreshToken.
     * @example
     * // Create one RefreshToken
     * const RefreshToken = await prisma.refreshToken.create({
     *   data: {
     *     // ... data to create a RefreshToken
     *   }
     * })
     * 
     */
    create<T extends RefreshTokenCreateArgs>(args: SelectSubset<T, RefreshTokenCreateArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many RefreshTokens.
     * @param {RefreshTokenCreateManyArgs} args - Arguments to create many RefreshTokens.
     * @example
     * // Create many RefreshTokens
     * const refreshToken = await prisma.refreshToken.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RefreshTokenCreateManyArgs>(args?: SelectSubset<T, RefreshTokenCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many RefreshTokens and returns the data saved in the database.
     * @param {RefreshTokenCreateManyAndReturnArgs} args - Arguments to create many RefreshTokens.
     * @example
     * // Create many RefreshTokens
     * const refreshToken = await prisma.refreshToken.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many RefreshTokens and only return the `id`
     * const refreshTokenWithIdOnly = await prisma.refreshToken.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RefreshTokenCreateManyAndReturnArgs>(args?: SelectSubset<T, RefreshTokenCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a RefreshToken.
     * @param {RefreshTokenDeleteArgs} args - Arguments to delete one RefreshToken.
     * @example
     * // Delete one RefreshToken
     * const RefreshToken = await prisma.refreshToken.delete({
     *   where: {
     *     // ... filter to delete one RefreshToken
     *   }
     * })
     * 
     */
    delete<T extends RefreshTokenDeleteArgs>(args: SelectSubset<T, RefreshTokenDeleteArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one RefreshToken.
     * @param {RefreshTokenUpdateArgs} args - Arguments to update one RefreshToken.
     * @example
     * // Update one RefreshToken
     * const refreshToken = await prisma.refreshToken.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RefreshTokenUpdateArgs>(args: SelectSubset<T, RefreshTokenUpdateArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more RefreshTokens.
     * @param {RefreshTokenDeleteManyArgs} args - Arguments to filter RefreshTokens to delete.
     * @example
     * // Delete a few RefreshTokens
     * const { count } = await prisma.refreshToken.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RefreshTokenDeleteManyArgs>(args?: SelectSubset<T, RefreshTokenDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more RefreshTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RefreshTokens
     * const refreshToken = await prisma.refreshToken.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RefreshTokenUpdateManyArgs>(args: SelectSubset<T, RefreshTokenUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one RefreshToken.
     * @param {RefreshTokenUpsertArgs} args - Arguments to update or create a RefreshToken.
     * @example
     * // Update or create a RefreshToken
     * const refreshToken = await prisma.refreshToken.upsert({
     *   create: {
     *     // ... data to create a RefreshToken
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RefreshToken we want to update
     *   }
     * })
     */
    upsert<T extends RefreshTokenUpsertArgs>(args: SelectSubset<T, RefreshTokenUpsertArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of RefreshTokens.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenCountArgs} args - Arguments to filter RefreshTokens to count.
     * @example
     * // Count the number of RefreshTokens
     * const count = await prisma.refreshToken.count({
     *   where: {
     *     // ... the filter for the RefreshTokens we want to count
     *   }
     * })
    **/
    count<T extends RefreshTokenCountArgs>(
      args?: Subset<T, RefreshTokenCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RefreshTokenCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a RefreshToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RefreshTokenAggregateArgs>(args: Subset<T, RefreshTokenAggregateArgs>): Prisma.PrismaPromise<GetRefreshTokenAggregateType<T>>

    /**
     * Group by RefreshToken.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RefreshTokenGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RefreshTokenGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RefreshTokenGroupByArgs['orderBy'] }
        : { orderBy?: RefreshTokenGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RefreshTokenGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRefreshTokenGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the RefreshToken model
   */
  readonly fields: RefreshTokenFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RefreshToken.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RefreshTokenClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    session<T extends UserSessionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, UserSessionDefaultArgs<ExtArgs>>): Prisma__UserSessionClient<$Result.GetResult<Prisma.$UserSessionPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    user<T extends IdentifierDefaultArgs<ExtArgs> = {}>(args?: Subset<T, IdentifierDefaultArgs<ExtArgs>>): Prisma__IdentifierClient<$Result.GetResult<Prisma.$IdentifierPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    parent<T extends RefreshToken$parentArgs<ExtArgs> = {}>(args?: Subset<T, RefreshToken$parentArgs<ExtArgs>>): Prisma__RefreshTokenClient<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    children<T extends RefreshToken$childrenArgs<ExtArgs> = {}>(args?: Subset<T, RefreshToken$childrenArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the RefreshToken model
   */ 
  interface RefreshTokenFieldRefs {
    readonly id: FieldRef<"RefreshToken", 'String'>
    readonly sessionId: FieldRef<"RefreshToken", 'String'>
    readonly userId: FieldRef<"RefreshToken", 'String'>
    readonly familyId: FieldRef<"RefreshToken", 'String'>
    readonly tokenHash: FieldRef<"RefreshToken", 'String'>
    readonly parentTokenId: FieldRef<"RefreshToken", 'String'>
    readonly isRevoked: FieldRef<"RefreshToken", 'Boolean'>
    readonly usedAt: FieldRef<"RefreshToken", 'DateTime'>
    readonly revokedAt: FieldRef<"RefreshToken", 'DateTime'>
    readonly expiresAt: FieldRef<"RefreshToken", 'DateTime'>
    readonly createdAt: FieldRef<"RefreshToken", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * RefreshToken findUnique
   */
  export type RefreshTokenFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter, which RefreshToken to fetch.
     */
    where: RefreshTokenWhereUniqueInput
  }

  /**
   * RefreshToken findUniqueOrThrow
   */
  export type RefreshTokenFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter, which RefreshToken to fetch.
     */
    where: RefreshTokenWhereUniqueInput
  }

  /**
   * RefreshToken findFirst
   */
  export type RefreshTokenFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter, which RefreshToken to fetch.
     */
    where?: RefreshTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefreshTokens to fetch.
     */
    orderBy?: RefreshTokenOrderByWithRelationInput | RefreshTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RefreshTokens.
     */
    cursor?: RefreshTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefreshTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefreshTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RefreshTokens.
     */
    distinct?: RefreshTokenScalarFieldEnum | RefreshTokenScalarFieldEnum[]
  }

  /**
   * RefreshToken findFirstOrThrow
   */
  export type RefreshTokenFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter, which RefreshToken to fetch.
     */
    where?: RefreshTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefreshTokens to fetch.
     */
    orderBy?: RefreshTokenOrderByWithRelationInput | RefreshTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for RefreshTokens.
     */
    cursor?: RefreshTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefreshTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefreshTokens.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of RefreshTokens.
     */
    distinct?: RefreshTokenScalarFieldEnum | RefreshTokenScalarFieldEnum[]
  }

  /**
   * RefreshToken findMany
   */
  export type RefreshTokenFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter, which RefreshTokens to fetch.
     */
    where?: RefreshTokenWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of RefreshTokens to fetch.
     */
    orderBy?: RefreshTokenOrderByWithRelationInput | RefreshTokenOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing RefreshTokens.
     */
    cursor?: RefreshTokenWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` RefreshTokens from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` RefreshTokens.
     */
    skip?: number
    distinct?: RefreshTokenScalarFieldEnum | RefreshTokenScalarFieldEnum[]
  }

  /**
   * RefreshToken create
   */
  export type RefreshTokenCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * The data needed to create a RefreshToken.
     */
    data: XOR<RefreshTokenCreateInput, RefreshTokenUncheckedCreateInput>
  }

  /**
   * RefreshToken createMany
   */
  export type RefreshTokenCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many RefreshTokens.
     */
    data: RefreshTokenCreateManyInput | RefreshTokenCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * RefreshToken createManyAndReturn
   */
  export type RefreshTokenCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many RefreshTokens.
     */
    data: RefreshTokenCreateManyInput | RefreshTokenCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * RefreshToken update
   */
  export type RefreshTokenUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * The data needed to update a RefreshToken.
     */
    data: XOR<RefreshTokenUpdateInput, RefreshTokenUncheckedUpdateInput>
    /**
     * Choose, which RefreshToken to update.
     */
    where: RefreshTokenWhereUniqueInput
  }

  /**
   * RefreshToken updateMany
   */
  export type RefreshTokenUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update RefreshTokens.
     */
    data: XOR<RefreshTokenUpdateManyMutationInput, RefreshTokenUncheckedUpdateManyInput>
    /**
     * Filter which RefreshTokens to update
     */
    where?: RefreshTokenWhereInput
  }

  /**
   * RefreshToken upsert
   */
  export type RefreshTokenUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * The filter to search for the RefreshToken to update in case it exists.
     */
    where: RefreshTokenWhereUniqueInput
    /**
     * In case the RefreshToken found by the `where` argument doesn't exist, create a new RefreshToken with this data.
     */
    create: XOR<RefreshTokenCreateInput, RefreshTokenUncheckedCreateInput>
    /**
     * In case the RefreshToken was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RefreshTokenUpdateInput, RefreshTokenUncheckedUpdateInput>
  }

  /**
   * RefreshToken delete
   */
  export type RefreshTokenDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    /**
     * Filter which RefreshToken to delete.
     */
    where: RefreshTokenWhereUniqueInput
  }

  /**
   * RefreshToken deleteMany
   */
  export type RefreshTokenDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which RefreshTokens to delete
     */
    where?: RefreshTokenWhereInput
  }

  /**
   * RefreshToken.parent
   */
  export type RefreshToken$parentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    where?: RefreshTokenWhereInput
  }

  /**
   * RefreshToken.children
   */
  export type RefreshToken$childrenArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
    where?: RefreshTokenWhereInput
    orderBy?: RefreshTokenOrderByWithRelationInput | RefreshTokenOrderByWithRelationInput[]
    cursor?: RefreshTokenWhereUniqueInput
    take?: number
    skip?: number
    distinct?: RefreshTokenScalarFieldEnum | RefreshTokenScalarFieldEnum[]
  }

  /**
   * RefreshToken without action
   */
  export type RefreshTokenDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: RefreshTokenSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RefreshTokenInclude<ExtArgs> | null
  }


  /**
   * Model OauthPkceState
   */

  export type AggregateOauthPkceState = {
    _count: OauthPkceStateCountAggregateOutputType | null
    _min: OauthPkceStateMinAggregateOutputType | null
    _max: OauthPkceStateMaxAggregateOutputType | null
  }

  export type OauthPkceStateMinAggregateOutputType = {
    id: string | null
    stateHash: string | null
    codeVerifierEncrypted: string | null
    codeChallenge: string | null
    codeChallengeMethod: string | null
    flowIntent: $Enums.AuthFlowIntent | null
    wasRiskChecked: boolean | null
    riskEvaluationId: string | null
    redirectUri: string | null
    clientIp: string | null
    deviceFingerprintHash: string | null
    userAgent: string | null
    expiresAt: Date | null
    consumedAt: Date | null
    createdAt: Date | null
  }

  export type OauthPkceStateMaxAggregateOutputType = {
    id: string | null
    stateHash: string | null
    codeVerifierEncrypted: string | null
    codeChallenge: string | null
    codeChallengeMethod: string | null
    flowIntent: $Enums.AuthFlowIntent | null
    wasRiskChecked: boolean | null
    riskEvaluationId: string | null
    redirectUri: string | null
    clientIp: string | null
    deviceFingerprintHash: string | null
    userAgent: string | null
    expiresAt: Date | null
    consumedAt: Date | null
    createdAt: Date | null
  }

  export type OauthPkceStateCountAggregateOutputType = {
    id: number
    stateHash: number
    codeVerifierEncrypted: number
    codeChallenge: number
    codeChallengeMethod: number
    flowIntent: number
    wasRiskChecked: number
    riskEvaluationId: number
    redirectUri: number
    clientIp: number
    deviceFingerprintHash: number
    userAgent: number
    expiresAt: number
    consumedAt: number
    createdAt: number
    _all: number
  }


  export type OauthPkceStateMinAggregateInputType = {
    id?: true
    stateHash?: true
    codeVerifierEncrypted?: true
    codeChallenge?: true
    codeChallengeMethod?: true
    flowIntent?: true
    wasRiskChecked?: true
    riskEvaluationId?: true
    redirectUri?: true
    clientIp?: true
    deviceFingerprintHash?: true
    userAgent?: true
    expiresAt?: true
    consumedAt?: true
    createdAt?: true
  }

  export type OauthPkceStateMaxAggregateInputType = {
    id?: true
    stateHash?: true
    codeVerifierEncrypted?: true
    codeChallenge?: true
    codeChallengeMethod?: true
    flowIntent?: true
    wasRiskChecked?: true
    riskEvaluationId?: true
    redirectUri?: true
    clientIp?: true
    deviceFingerprintHash?: true
    userAgent?: true
    expiresAt?: true
    consumedAt?: true
    createdAt?: true
  }

  export type OauthPkceStateCountAggregateInputType = {
    id?: true
    stateHash?: true
    codeVerifierEncrypted?: true
    codeChallenge?: true
    codeChallengeMethod?: true
    flowIntent?: true
    wasRiskChecked?: true
    riskEvaluationId?: true
    redirectUri?: true
    clientIp?: true
    deviceFingerprintHash?: true
    userAgent?: true
    expiresAt?: true
    consumedAt?: true
    createdAt?: true
    _all?: true
  }

  export type OauthPkceStateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OauthPkceState to aggregate.
     */
    where?: OauthPkceStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OauthPkceStates to fetch.
     */
    orderBy?: OauthPkceStateOrderByWithRelationInput | OauthPkceStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OauthPkceStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OauthPkceStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OauthPkceStates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OauthPkceStates
    **/
    _count?: true | OauthPkceStateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OauthPkceStateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OauthPkceStateMaxAggregateInputType
  }

  export type GetOauthPkceStateAggregateType<T extends OauthPkceStateAggregateArgs> = {
        [P in keyof T & keyof AggregateOauthPkceState]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOauthPkceState[P]>
      : GetScalarType<T[P], AggregateOauthPkceState[P]>
  }




  export type OauthPkceStateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OauthPkceStateWhereInput
    orderBy?: OauthPkceStateOrderByWithAggregationInput | OauthPkceStateOrderByWithAggregationInput[]
    by: OauthPkceStateScalarFieldEnum[] | OauthPkceStateScalarFieldEnum
    having?: OauthPkceStateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OauthPkceStateCountAggregateInputType | true
    _min?: OauthPkceStateMinAggregateInputType
    _max?: OauthPkceStateMaxAggregateInputType
  }

  export type OauthPkceStateGroupByOutputType = {
    id: string
    stateHash: string
    codeVerifierEncrypted: string
    codeChallenge: string
    codeChallengeMethod: string
    flowIntent: $Enums.AuthFlowIntent
    wasRiskChecked: boolean
    riskEvaluationId: string | null
    redirectUri: string
    clientIp: string
    deviceFingerprintHash: string
    userAgent: string
    expiresAt: Date
    consumedAt: Date | null
    createdAt: Date
    _count: OauthPkceStateCountAggregateOutputType | null
    _min: OauthPkceStateMinAggregateOutputType | null
    _max: OauthPkceStateMaxAggregateOutputType | null
  }

  type GetOauthPkceStateGroupByPayload<T extends OauthPkceStateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OauthPkceStateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OauthPkceStateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OauthPkceStateGroupByOutputType[P]>
            : GetScalarType<T[P], OauthPkceStateGroupByOutputType[P]>
        }
      >
    >


  export type OauthPkceStateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    stateHash?: boolean
    codeVerifierEncrypted?: boolean
    codeChallenge?: boolean
    codeChallengeMethod?: boolean
    flowIntent?: boolean
    wasRiskChecked?: boolean
    riskEvaluationId?: boolean
    redirectUri?: boolean
    clientIp?: boolean
    deviceFingerprintHash?: boolean
    userAgent?: boolean
    expiresAt?: boolean
    consumedAt?: boolean
    createdAt?: boolean
    riskEvaluation?: boolean | OauthPkceState$riskEvaluationArgs<ExtArgs>
  }, ExtArgs["result"]["oauthPkceState"]>

  export type OauthPkceStateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    stateHash?: boolean
    codeVerifierEncrypted?: boolean
    codeChallenge?: boolean
    codeChallengeMethod?: boolean
    flowIntent?: boolean
    wasRiskChecked?: boolean
    riskEvaluationId?: boolean
    redirectUri?: boolean
    clientIp?: boolean
    deviceFingerprintHash?: boolean
    userAgent?: boolean
    expiresAt?: boolean
    consumedAt?: boolean
    createdAt?: boolean
    riskEvaluation?: boolean | OauthPkceState$riskEvaluationArgs<ExtArgs>
  }, ExtArgs["result"]["oauthPkceState"]>

  export type OauthPkceStateSelectScalar = {
    id?: boolean
    stateHash?: boolean
    codeVerifierEncrypted?: boolean
    codeChallenge?: boolean
    codeChallengeMethod?: boolean
    flowIntent?: boolean
    wasRiskChecked?: boolean
    riskEvaluationId?: boolean
    redirectUri?: boolean
    clientIp?: boolean
    deviceFingerprintHash?: boolean
    userAgent?: boolean
    expiresAt?: boolean
    consumedAt?: boolean
    createdAt?: boolean
  }

  export type OauthPkceStateInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    riskEvaluation?: boolean | OauthPkceState$riskEvaluationArgs<ExtArgs>
  }
  export type OauthPkceStateIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    riskEvaluation?: boolean | OauthPkceState$riskEvaluationArgs<ExtArgs>
  }

  export type $OauthPkceStatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OauthPkceState"
    objects: {
      riskEvaluation: Prisma.$SignupRiskEvaluationPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      stateHash: string
      codeVerifierEncrypted: string
      codeChallenge: string
      codeChallengeMethod: string
      flowIntent: $Enums.AuthFlowIntent
      wasRiskChecked: boolean
      riskEvaluationId: string | null
      redirectUri: string
      clientIp: string
      deviceFingerprintHash: string
      userAgent: string
      expiresAt: Date
      consumedAt: Date | null
      createdAt: Date
    }, ExtArgs["result"]["oauthPkceState"]>
    composites: {}
  }

  type OauthPkceStateGetPayload<S extends boolean | null | undefined | OauthPkceStateDefaultArgs> = $Result.GetResult<Prisma.$OauthPkceStatePayload, S>

  type OauthPkceStateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<OauthPkceStateFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: OauthPkceStateCountAggregateInputType | true
    }

  export interface OauthPkceStateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OauthPkceState'], meta: { name: 'OauthPkceState' } }
    /**
     * Find zero or one OauthPkceState that matches the filter.
     * @param {OauthPkceStateFindUniqueArgs} args - Arguments to find a OauthPkceState
     * @example
     * // Get one OauthPkceState
     * const oauthPkceState = await prisma.oauthPkceState.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OauthPkceStateFindUniqueArgs>(args: SelectSubset<T, OauthPkceStateFindUniqueArgs<ExtArgs>>): Prisma__OauthPkceStateClient<$Result.GetResult<Prisma.$OauthPkceStatePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one OauthPkceState that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {OauthPkceStateFindUniqueOrThrowArgs} args - Arguments to find a OauthPkceState
     * @example
     * // Get one OauthPkceState
     * const oauthPkceState = await prisma.oauthPkceState.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OauthPkceStateFindUniqueOrThrowArgs>(args: SelectSubset<T, OauthPkceStateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OauthPkceStateClient<$Result.GetResult<Prisma.$OauthPkceStatePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first OauthPkceState that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OauthPkceStateFindFirstArgs} args - Arguments to find a OauthPkceState
     * @example
     * // Get one OauthPkceState
     * const oauthPkceState = await prisma.oauthPkceState.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OauthPkceStateFindFirstArgs>(args?: SelectSubset<T, OauthPkceStateFindFirstArgs<ExtArgs>>): Prisma__OauthPkceStateClient<$Result.GetResult<Prisma.$OauthPkceStatePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first OauthPkceState that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OauthPkceStateFindFirstOrThrowArgs} args - Arguments to find a OauthPkceState
     * @example
     * // Get one OauthPkceState
     * const oauthPkceState = await prisma.oauthPkceState.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OauthPkceStateFindFirstOrThrowArgs>(args?: SelectSubset<T, OauthPkceStateFindFirstOrThrowArgs<ExtArgs>>): Prisma__OauthPkceStateClient<$Result.GetResult<Prisma.$OauthPkceStatePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more OauthPkceStates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OauthPkceStateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OauthPkceStates
     * const oauthPkceStates = await prisma.oauthPkceState.findMany()
     * 
     * // Get first 10 OauthPkceStates
     * const oauthPkceStates = await prisma.oauthPkceState.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const oauthPkceStateWithIdOnly = await prisma.oauthPkceState.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OauthPkceStateFindManyArgs>(args?: SelectSubset<T, OauthPkceStateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OauthPkceStatePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a OauthPkceState.
     * @param {OauthPkceStateCreateArgs} args - Arguments to create a OauthPkceState.
     * @example
     * // Create one OauthPkceState
     * const OauthPkceState = await prisma.oauthPkceState.create({
     *   data: {
     *     // ... data to create a OauthPkceState
     *   }
     * })
     * 
     */
    create<T extends OauthPkceStateCreateArgs>(args: SelectSubset<T, OauthPkceStateCreateArgs<ExtArgs>>): Prisma__OauthPkceStateClient<$Result.GetResult<Prisma.$OauthPkceStatePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many OauthPkceStates.
     * @param {OauthPkceStateCreateManyArgs} args - Arguments to create many OauthPkceStates.
     * @example
     * // Create many OauthPkceStates
     * const oauthPkceState = await prisma.oauthPkceState.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OauthPkceStateCreateManyArgs>(args?: SelectSubset<T, OauthPkceStateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OauthPkceStates and returns the data saved in the database.
     * @param {OauthPkceStateCreateManyAndReturnArgs} args - Arguments to create many OauthPkceStates.
     * @example
     * // Create many OauthPkceStates
     * const oauthPkceState = await prisma.oauthPkceState.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OauthPkceStates and only return the `id`
     * const oauthPkceStateWithIdOnly = await prisma.oauthPkceState.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OauthPkceStateCreateManyAndReturnArgs>(args?: SelectSubset<T, OauthPkceStateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OauthPkceStatePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a OauthPkceState.
     * @param {OauthPkceStateDeleteArgs} args - Arguments to delete one OauthPkceState.
     * @example
     * // Delete one OauthPkceState
     * const OauthPkceState = await prisma.oauthPkceState.delete({
     *   where: {
     *     // ... filter to delete one OauthPkceState
     *   }
     * })
     * 
     */
    delete<T extends OauthPkceStateDeleteArgs>(args: SelectSubset<T, OauthPkceStateDeleteArgs<ExtArgs>>): Prisma__OauthPkceStateClient<$Result.GetResult<Prisma.$OauthPkceStatePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one OauthPkceState.
     * @param {OauthPkceStateUpdateArgs} args - Arguments to update one OauthPkceState.
     * @example
     * // Update one OauthPkceState
     * const oauthPkceState = await prisma.oauthPkceState.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OauthPkceStateUpdateArgs>(args: SelectSubset<T, OauthPkceStateUpdateArgs<ExtArgs>>): Prisma__OauthPkceStateClient<$Result.GetResult<Prisma.$OauthPkceStatePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more OauthPkceStates.
     * @param {OauthPkceStateDeleteManyArgs} args - Arguments to filter OauthPkceStates to delete.
     * @example
     * // Delete a few OauthPkceStates
     * const { count } = await prisma.oauthPkceState.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OauthPkceStateDeleteManyArgs>(args?: SelectSubset<T, OauthPkceStateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OauthPkceStates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OauthPkceStateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OauthPkceStates
     * const oauthPkceState = await prisma.oauthPkceState.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OauthPkceStateUpdateManyArgs>(args: SelectSubset<T, OauthPkceStateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one OauthPkceState.
     * @param {OauthPkceStateUpsertArgs} args - Arguments to update or create a OauthPkceState.
     * @example
     * // Update or create a OauthPkceState
     * const oauthPkceState = await prisma.oauthPkceState.upsert({
     *   create: {
     *     // ... data to create a OauthPkceState
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OauthPkceState we want to update
     *   }
     * })
     */
    upsert<T extends OauthPkceStateUpsertArgs>(args: SelectSubset<T, OauthPkceStateUpsertArgs<ExtArgs>>): Prisma__OauthPkceStateClient<$Result.GetResult<Prisma.$OauthPkceStatePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of OauthPkceStates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OauthPkceStateCountArgs} args - Arguments to filter OauthPkceStates to count.
     * @example
     * // Count the number of OauthPkceStates
     * const count = await prisma.oauthPkceState.count({
     *   where: {
     *     // ... the filter for the OauthPkceStates we want to count
     *   }
     * })
    **/
    count<T extends OauthPkceStateCountArgs>(
      args?: Subset<T, OauthPkceStateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OauthPkceStateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OauthPkceState.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OauthPkceStateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OauthPkceStateAggregateArgs>(args: Subset<T, OauthPkceStateAggregateArgs>): Prisma.PrismaPromise<GetOauthPkceStateAggregateType<T>>

    /**
     * Group by OauthPkceState.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OauthPkceStateGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OauthPkceStateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OauthPkceStateGroupByArgs['orderBy'] }
        : { orderBy?: OauthPkceStateGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OauthPkceStateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOauthPkceStateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OauthPkceState model
   */
  readonly fields: OauthPkceStateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OauthPkceState.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OauthPkceStateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    riskEvaluation<T extends OauthPkceState$riskEvaluationArgs<ExtArgs> = {}>(args?: Subset<T, OauthPkceState$riskEvaluationArgs<ExtArgs>>): Prisma__SignupRiskEvaluationClient<$Result.GetResult<Prisma.$SignupRiskEvaluationPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the OauthPkceState model
   */ 
  interface OauthPkceStateFieldRefs {
    readonly id: FieldRef<"OauthPkceState", 'String'>
    readonly stateHash: FieldRef<"OauthPkceState", 'String'>
    readonly codeVerifierEncrypted: FieldRef<"OauthPkceState", 'String'>
    readonly codeChallenge: FieldRef<"OauthPkceState", 'String'>
    readonly codeChallengeMethod: FieldRef<"OauthPkceState", 'String'>
    readonly flowIntent: FieldRef<"OauthPkceState", 'AuthFlowIntent'>
    readonly wasRiskChecked: FieldRef<"OauthPkceState", 'Boolean'>
    readonly riskEvaluationId: FieldRef<"OauthPkceState", 'String'>
    readonly redirectUri: FieldRef<"OauthPkceState", 'String'>
    readonly clientIp: FieldRef<"OauthPkceState", 'String'>
    readonly deviceFingerprintHash: FieldRef<"OauthPkceState", 'String'>
    readonly userAgent: FieldRef<"OauthPkceState", 'String'>
    readonly expiresAt: FieldRef<"OauthPkceState", 'DateTime'>
    readonly consumedAt: FieldRef<"OauthPkceState", 'DateTime'>
    readonly createdAt: FieldRef<"OauthPkceState", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OauthPkceState findUnique
   */
  export type OauthPkceStateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthPkceState
     */
    select?: OauthPkceStateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthPkceStateInclude<ExtArgs> | null
    /**
     * Filter, which OauthPkceState to fetch.
     */
    where: OauthPkceStateWhereUniqueInput
  }

  /**
   * OauthPkceState findUniqueOrThrow
   */
  export type OauthPkceStateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthPkceState
     */
    select?: OauthPkceStateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthPkceStateInclude<ExtArgs> | null
    /**
     * Filter, which OauthPkceState to fetch.
     */
    where: OauthPkceStateWhereUniqueInput
  }

  /**
   * OauthPkceState findFirst
   */
  export type OauthPkceStateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthPkceState
     */
    select?: OauthPkceStateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthPkceStateInclude<ExtArgs> | null
    /**
     * Filter, which OauthPkceState to fetch.
     */
    where?: OauthPkceStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OauthPkceStates to fetch.
     */
    orderBy?: OauthPkceStateOrderByWithRelationInput | OauthPkceStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OauthPkceStates.
     */
    cursor?: OauthPkceStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OauthPkceStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OauthPkceStates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OauthPkceStates.
     */
    distinct?: OauthPkceStateScalarFieldEnum | OauthPkceStateScalarFieldEnum[]
  }

  /**
   * OauthPkceState findFirstOrThrow
   */
  export type OauthPkceStateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthPkceState
     */
    select?: OauthPkceStateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthPkceStateInclude<ExtArgs> | null
    /**
     * Filter, which OauthPkceState to fetch.
     */
    where?: OauthPkceStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OauthPkceStates to fetch.
     */
    orderBy?: OauthPkceStateOrderByWithRelationInput | OauthPkceStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OauthPkceStates.
     */
    cursor?: OauthPkceStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OauthPkceStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OauthPkceStates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OauthPkceStates.
     */
    distinct?: OauthPkceStateScalarFieldEnum | OauthPkceStateScalarFieldEnum[]
  }

  /**
   * OauthPkceState findMany
   */
  export type OauthPkceStateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthPkceState
     */
    select?: OauthPkceStateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthPkceStateInclude<ExtArgs> | null
    /**
     * Filter, which OauthPkceStates to fetch.
     */
    where?: OauthPkceStateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OauthPkceStates to fetch.
     */
    orderBy?: OauthPkceStateOrderByWithRelationInput | OauthPkceStateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OauthPkceStates.
     */
    cursor?: OauthPkceStateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OauthPkceStates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OauthPkceStates.
     */
    skip?: number
    distinct?: OauthPkceStateScalarFieldEnum | OauthPkceStateScalarFieldEnum[]
  }

  /**
   * OauthPkceState create
   */
  export type OauthPkceStateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthPkceState
     */
    select?: OauthPkceStateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthPkceStateInclude<ExtArgs> | null
    /**
     * The data needed to create a OauthPkceState.
     */
    data: XOR<OauthPkceStateCreateInput, OauthPkceStateUncheckedCreateInput>
  }

  /**
   * OauthPkceState createMany
   */
  export type OauthPkceStateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OauthPkceStates.
     */
    data: OauthPkceStateCreateManyInput | OauthPkceStateCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OauthPkceState createManyAndReturn
   */
  export type OauthPkceStateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthPkceState
     */
    select?: OauthPkceStateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many OauthPkceStates.
     */
    data: OauthPkceStateCreateManyInput | OauthPkceStateCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthPkceStateIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * OauthPkceState update
   */
  export type OauthPkceStateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthPkceState
     */
    select?: OauthPkceStateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthPkceStateInclude<ExtArgs> | null
    /**
     * The data needed to update a OauthPkceState.
     */
    data: XOR<OauthPkceStateUpdateInput, OauthPkceStateUncheckedUpdateInput>
    /**
     * Choose, which OauthPkceState to update.
     */
    where: OauthPkceStateWhereUniqueInput
  }

  /**
   * OauthPkceState updateMany
   */
  export type OauthPkceStateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OauthPkceStates.
     */
    data: XOR<OauthPkceStateUpdateManyMutationInput, OauthPkceStateUncheckedUpdateManyInput>
    /**
     * Filter which OauthPkceStates to update
     */
    where?: OauthPkceStateWhereInput
  }

  /**
   * OauthPkceState upsert
   */
  export type OauthPkceStateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthPkceState
     */
    select?: OauthPkceStateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthPkceStateInclude<ExtArgs> | null
    /**
     * The filter to search for the OauthPkceState to update in case it exists.
     */
    where: OauthPkceStateWhereUniqueInput
    /**
     * In case the OauthPkceState found by the `where` argument doesn't exist, create a new OauthPkceState with this data.
     */
    create: XOR<OauthPkceStateCreateInput, OauthPkceStateUncheckedCreateInput>
    /**
     * In case the OauthPkceState was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OauthPkceStateUpdateInput, OauthPkceStateUncheckedUpdateInput>
  }

  /**
   * OauthPkceState delete
   */
  export type OauthPkceStateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthPkceState
     */
    select?: OauthPkceStateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthPkceStateInclude<ExtArgs> | null
    /**
     * Filter which OauthPkceState to delete.
     */
    where: OauthPkceStateWhereUniqueInput
  }

  /**
   * OauthPkceState deleteMany
   */
  export type OauthPkceStateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OauthPkceStates to delete
     */
    where?: OauthPkceStateWhereInput
  }

  /**
   * OauthPkceState.riskEvaluation
   */
  export type OauthPkceState$riskEvaluationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SignupRiskEvaluation
     */
    select?: SignupRiskEvaluationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SignupRiskEvaluationInclude<ExtArgs> | null
    where?: SignupRiskEvaluationWhereInput
  }

  /**
   * OauthPkceState without action
   */
  export type OauthPkceStateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthPkceState
     */
    select?: OauthPkceStateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthPkceStateInclude<ExtArgs> | null
  }


  /**
   * Model OauthIdentity
   */

  export type AggregateOauthIdentity = {
    _count: OauthIdentityCountAggregateOutputType | null
    _min: OauthIdentityMinAggregateOutputType | null
    _max: OauthIdentityMaxAggregateOutputType | null
  }

  export type OauthIdentityMinAggregateOutputType = {
    id: string | null
    userId: string | null
    provider: $Enums.OauthProvider | null
    providerUserId: string | null
    googleSub: string | null
    providerEmail: string | null
    providerEmailVerified: boolean | null
    providerName: string | null
    linkedVia: $Enums.OauthLinkMethod | null
    lastUsedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OauthIdentityMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    provider: $Enums.OauthProvider | null
    providerUserId: string | null
    googleSub: string | null
    providerEmail: string | null
    providerEmailVerified: boolean | null
    providerName: string | null
    linkedVia: $Enums.OauthLinkMethod | null
    lastUsedAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type OauthIdentityCountAggregateOutputType = {
    id: number
    userId: number
    provider: number
    providerUserId: number
    googleSub: number
    providerEmail: number
    providerEmailVerified: number
    providerName: number
    linkedVia: number
    lastUsedAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type OauthIdentityMinAggregateInputType = {
    id?: true
    userId?: true
    provider?: true
    providerUserId?: true
    googleSub?: true
    providerEmail?: true
    providerEmailVerified?: true
    providerName?: true
    linkedVia?: true
    lastUsedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OauthIdentityMaxAggregateInputType = {
    id?: true
    userId?: true
    provider?: true
    providerUserId?: true
    googleSub?: true
    providerEmail?: true
    providerEmailVerified?: true
    providerName?: true
    linkedVia?: true
    lastUsedAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type OauthIdentityCountAggregateInputType = {
    id?: true
    userId?: true
    provider?: true
    providerUserId?: true
    googleSub?: true
    providerEmail?: true
    providerEmailVerified?: true
    providerName?: true
    linkedVia?: true
    lastUsedAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type OauthIdentityAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OauthIdentity to aggregate.
     */
    where?: OauthIdentityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OauthIdentities to fetch.
     */
    orderBy?: OauthIdentityOrderByWithRelationInput | OauthIdentityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: OauthIdentityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OauthIdentities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OauthIdentities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned OauthIdentities
    **/
    _count?: true | OauthIdentityCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: OauthIdentityMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: OauthIdentityMaxAggregateInputType
  }

  export type GetOauthIdentityAggregateType<T extends OauthIdentityAggregateArgs> = {
        [P in keyof T & keyof AggregateOauthIdentity]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateOauthIdentity[P]>
      : GetScalarType<T[P], AggregateOauthIdentity[P]>
  }




  export type OauthIdentityGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: OauthIdentityWhereInput
    orderBy?: OauthIdentityOrderByWithAggregationInput | OauthIdentityOrderByWithAggregationInput[]
    by: OauthIdentityScalarFieldEnum[] | OauthIdentityScalarFieldEnum
    having?: OauthIdentityScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: OauthIdentityCountAggregateInputType | true
    _min?: OauthIdentityMinAggregateInputType
    _max?: OauthIdentityMaxAggregateInputType
  }

  export type OauthIdentityGroupByOutputType = {
    id: string
    userId: string
    provider: $Enums.OauthProvider
    providerUserId: string
    googleSub: string | null
    providerEmail: string
    providerEmailVerified: boolean
    providerName: string | null
    linkedVia: $Enums.OauthLinkMethod
    lastUsedAt: Date
    createdAt: Date
    updatedAt: Date
    _count: OauthIdentityCountAggregateOutputType | null
    _min: OauthIdentityMinAggregateOutputType | null
    _max: OauthIdentityMaxAggregateOutputType | null
  }

  type GetOauthIdentityGroupByPayload<T extends OauthIdentityGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<OauthIdentityGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof OauthIdentityGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], OauthIdentityGroupByOutputType[P]>
            : GetScalarType<T[P], OauthIdentityGroupByOutputType[P]>
        }
      >
    >


  export type OauthIdentitySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    provider?: boolean
    providerUserId?: boolean
    googleSub?: boolean
    providerEmail?: boolean
    providerEmailVerified?: boolean
    providerName?: boolean
    linkedVia?: boolean
    lastUsedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | IdentifierDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["oauthIdentity"]>

  export type OauthIdentitySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    provider?: boolean
    providerUserId?: boolean
    googleSub?: boolean
    providerEmail?: boolean
    providerEmailVerified?: boolean
    providerName?: boolean
    linkedVia?: boolean
    lastUsedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    user?: boolean | IdentifierDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["oauthIdentity"]>

  export type OauthIdentitySelectScalar = {
    id?: boolean
    userId?: boolean
    provider?: boolean
    providerUserId?: boolean
    googleSub?: boolean
    providerEmail?: boolean
    providerEmailVerified?: boolean
    providerName?: boolean
    linkedVia?: boolean
    lastUsedAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type OauthIdentityInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | IdentifierDefaultArgs<ExtArgs>
  }
  export type OauthIdentityIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | IdentifierDefaultArgs<ExtArgs>
  }

  export type $OauthIdentityPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "OauthIdentity"
    objects: {
      user: Prisma.$IdentifierPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string
      provider: $Enums.OauthProvider
      providerUserId: string
      googleSub: string | null
      providerEmail: string
      providerEmailVerified: boolean
      providerName: string | null
      linkedVia: $Enums.OauthLinkMethod
      lastUsedAt: Date
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["oauthIdentity"]>
    composites: {}
  }

  type OauthIdentityGetPayload<S extends boolean | null | undefined | OauthIdentityDefaultArgs> = $Result.GetResult<Prisma.$OauthIdentityPayload, S>

  type OauthIdentityCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<OauthIdentityFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: OauthIdentityCountAggregateInputType | true
    }

  export interface OauthIdentityDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['OauthIdentity'], meta: { name: 'OauthIdentity' } }
    /**
     * Find zero or one OauthIdentity that matches the filter.
     * @param {OauthIdentityFindUniqueArgs} args - Arguments to find a OauthIdentity
     * @example
     * // Get one OauthIdentity
     * const oauthIdentity = await prisma.oauthIdentity.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends OauthIdentityFindUniqueArgs>(args: SelectSubset<T, OauthIdentityFindUniqueArgs<ExtArgs>>): Prisma__OauthIdentityClient<$Result.GetResult<Prisma.$OauthIdentityPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one OauthIdentity that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {OauthIdentityFindUniqueOrThrowArgs} args - Arguments to find a OauthIdentity
     * @example
     * // Get one OauthIdentity
     * const oauthIdentity = await prisma.oauthIdentity.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends OauthIdentityFindUniqueOrThrowArgs>(args: SelectSubset<T, OauthIdentityFindUniqueOrThrowArgs<ExtArgs>>): Prisma__OauthIdentityClient<$Result.GetResult<Prisma.$OauthIdentityPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first OauthIdentity that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OauthIdentityFindFirstArgs} args - Arguments to find a OauthIdentity
     * @example
     * // Get one OauthIdentity
     * const oauthIdentity = await prisma.oauthIdentity.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends OauthIdentityFindFirstArgs>(args?: SelectSubset<T, OauthIdentityFindFirstArgs<ExtArgs>>): Prisma__OauthIdentityClient<$Result.GetResult<Prisma.$OauthIdentityPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first OauthIdentity that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OauthIdentityFindFirstOrThrowArgs} args - Arguments to find a OauthIdentity
     * @example
     * // Get one OauthIdentity
     * const oauthIdentity = await prisma.oauthIdentity.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends OauthIdentityFindFirstOrThrowArgs>(args?: SelectSubset<T, OauthIdentityFindFirstOrThrowArgs<ExtArgs>>): Prisma__OauthIdentityClient<$Result.GetResult<Prisma.$OauthIdentityPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more OauthIdentities that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OauthIdentityFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all OauthIdentities
     * const oauthIdentities = await prisma.oauthIdentity.findMany()
     * 
     * // Get first 10 OauthIdentities
     * const oauthIdentities = await prisma.oauthIdentity.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const oauthIdentityWithIdOnly = await prisma.oauthIdentity.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends OauthIdentityFindManyArgs>(args?: SelectSubset<T, OauthIdentityFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OauthIdentityPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a OauthIdentity.
     * @param {OauthIdentityCreateArgs} args - Arguments to create a OauthIdentity.
     * @example
     * // Create one OauthIdentity
     * const OauthIdentity = await prisma.oauthIdentity.create({
     *   data: {
     *     // ... data to create a OauthIdentity
     *   }
     * })
     * 
     */
    create<T extends OauthIdentityCreateArgs>(args: SelectSubset<T, OauthIdentityCreateArgs<ExtArgs>>): Prisma__OauthIdentityClient<$Result.GetResult<Prisma.$OauthIdentityPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many OauthIdentities.
     * @param {OauthIdentityCreateManyArgs} args - Arguments to create many OauthIdentities.
     * @example
     * // Create many OauthIdentities
     * const oauthIdentity = await prisma.oauthIdentity.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends OauthIdentityCreateManyArgs>(args?: SelectSubset<T, OauthIdentityCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many OauthIdentities and returns the data saved in the database.
     * @param {OauthIdentityCreateManyAndReturnArgs} args - Arguments to create many OauthIdentities.
     * @example
     * // Create many OauthIdentities
     * const oauthIdentity = await prisma.oauthIdentity.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many OauthIdentities and only return the `id`
     * const oauthIdentityWithIdOnly = await prisma.oauthIdentity.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends OauthIdentityCreateManyAndReturnArgs>(args?: SelectSubset<T, OauthIdentityCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$OauthIdentityPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a OauthIdentity.
     * @param {OauthIdentityDeleteArgs} args - Arguments to delete one OauthIdentity.
     * @example
     * // Delete one OauthIdentity
     * const OauthIdentity = await prisma.oauthIdentity.delete({
     *   where: {
     *     // ... filter to delete one OauthIdentity
     *   }
     * })
     * 
     */
    delete<T extends OauthIdentityDeleteArgs>(args: SelectSubset<T, OauthIdentityDeleteArgs<ExtArgs>>): Prisma__OauthIdentityClient<$Result.GetResult<Prisma.$OauthIdentityPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one OauthIdentity.
     * @param {OauthIdentityUpdateArgs} args - Arguments to update one OauthIdentity.
     * @example
     * // Update one OauthIdentity
     * const oauthIdentity = await prisma.oauthIdentity.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends OauthIdentityUpdateArgs>(args: SelectSubset<T, OauthIdentityUpdateArgs<ExtArgs>>): Prisma__OauthIdentityClient<$Result.GetResult<Prisma.$OauthIdentityPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more OauthIdentities.
     * @param {OauthIdentityDeleteManyArgs} args - Arguments to filter OauthIdentities to delete.
     * @example
     * // Delete a few OauthIdentities
     * const { count } = await prisma.oauthIdentity.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends OauthIdentityDeleteManyArgs>(args?: SelectSubset<T, OauthIdentityDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more OauthIdentities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OauthIdentityUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many OauthIdentities
     * const oauthIdentity = await prisma.oauthIdentity.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends OauthIdentityUpdateManyArgs>(args: SelectSubset<T, OauthIdentityUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one OauthIdentity.
     * @param {OauthIdentityUpsertArgs} args - Arguments to update or create a OauthIdentity.
     * @example
     * // Update or create a OauthIdentity
     * const oauthIdentity = await prisma.oauthIdentity.upsert({
     *   create: {
     *     // ... data to create a OauthIdentity
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the OauthIdentity we want to update
     *   }
     * })
     */
    upsert<T extends OauthIdentityUpsertArgs>(args: SelectSubset<T, OauthIdentityUpsertArgs<ExtArgs>>): Prisma__OauthIdentityClient<$Result.GetResult<Prisma.$OauthIdentityPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of OauthIdentities.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OauthIdentityCountArgs} args - Arguments to filter OauthIdentities to count.
     * @example
     * // Count the number of OauthIdentities
     * const count = await prisma.oauthIdentity.count({
     *   where: {
     *     // ... the filter for the OauthIdentities we want to count
     *   }
     * })
    **/
    count<T extends OauthIdentityCountArgs>(
      args?: Subset<T, OauthIdentityCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], OauthIdentityCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a OauthIdentity.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OauthIdentityAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends OauthIdentityAggregateArgs>(args: Subset<T, OauthIdentityAggregateArgs>): Prisma.PrismaPromise<GetOauthIdentityAggregateType<T>>

    /**
     * Group by OauthIdentity.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {OauthIdentityGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends OauthIdentityGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: OauthIdentityGroupByArgs['orderBy'] }
        : { orderBy?: OauthIdentityGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, OauthIdentityGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetOauthIdentityGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the OauthIdentity model
   */
  readonly fields: OauthIdentityFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for OauthIdentity.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__OauthIdentityClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends IdentifierDefaultArgs<ExtArgs> = {}>(args?: Subset<T, IdentifierDefaultArgs<ExtArgs>>): Prisma__IdentifierClient<$Result.GetResult<Prisma.$IdentifierPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the OauthIdentity model
   */ 
  interface OauthIdentityFieldRefs {
    readonly id: FieldRef<"OauthIdentity", 'String'>
    readonly userId: FieldRef<"OauthIdentity", 'String'>
    readonly provider: FieldRef<"OauthIdentity", 'OauthProvider'>
    readonly providerUserId: FieldRef<"OauthIdentity", 'String'>
    readonly googleSub: FieldRef<"OauthIdentity", 'String'>
    readonly providerEmail: FieldRef<"OauthIdentity", 'String'>
    readonly providerEmailVerified: FieldRef<"OauthIdentity", 'Boolean'>
    readonly providerName: FieldRef<"OauthIdentity", 'String'>
    readonly linkedVia: FieldRef<"OauthIdentity", 'OauthLinkMethod'>
    readonly lastUsedAt: FieldRef<"OauthIdentity", 'DateTime'>
    readonly createdAt: FieldRef<"OauthIdentity", 'DateTime'>
    readonly updatedAt: FieldRef<"OauthIdentity", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * OauthIdentity findUnique
   */
  export type OauthIdentityFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthIdentity
     */
    select?: OauthIdentitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthIdentityInclude<ExtArgs> | null
    /**
     * Filter, which OauthIdentity to fetch.
     */
    where: OauthIdentityWhereUniqueInput
  }

  /**
   * OauthIdentity findUniqueOrThrow
   */
  export type OauthIdentityFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthIdentity
     */
    select?: OauthIdentitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthIdentityInclude<ExtArgs> | null
    /**
     * Filter, which OauthIdentity to fetch.
     */
    where: OauthIdentityWhereUniqueInput
  }

  /**
   * OauthIdentity findFirst
   */
  export type OauthIdentityFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthIdentity
     */
    select?: OauthIdentitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthIdentityInclude<ExtArgs> | null
    /**
     * Filter, which OauthIdentity to fetch.
     */
    where?: OauthIdentityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OauthIdentities to fetch.
     */
    orderBy?: OauthIdentityOrderByWithRelationInput | OauthIdentityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OauthIdentities.
     */
    cursor?: OauthIdentityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OauthIdentities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OauthIdentities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OauthIdentities.
     */
    distinct?: OauthIdentityScalarFieldEnum | OauthIdentityScalarFieldEnum[]
  }

  /**
   * OauthIdentity findFirstOrThrow
   */
  export type OauthIdentityFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthIdentity
     */
    select?: OauthIdentitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthIdentityInclude<ExtArgs> | null
    /**
     * Filter, which OauthIdentity to fetch.
     */
    where?: OauthIdentityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OauthIdentities to fetch.
     */
    orderBy?: OauthIdentityOrderByWithRelationInput | OauthIdentityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for OauthIdentities.
     */
    cursor?: OauthIdentityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OauthIdentities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OauthIdentities.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of OauthIdentities.
     */
    distinct?: OauthIdentityScalarFieldEnum | OauthIdentityScalarFieldEnum[]
  }

  /**
   * OauthIdentity findMany
   */
  export type OauthIdentityFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthIdentity
     */
    select?: OauthIdentitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthIdentityInclude<ExtArgs> | null
    /**
     * Filter, which OauthIdentities to fetch.
     */
    where?: OauthIdentityWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of OauthIdentities to fetch.
     */
    orderBy?: OauthIdentityOrderByWithRelationInput | OauthIdentityOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing OauthIdentities.
     */
    cursor?: OauthIdentityWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` OauthIdentities from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` OauthIdentities.
     */
    skip?: number
    distinct?: OauthIdentityScalarFieldEnum | OauthIdentityScalarFieldEnum[]
  }

  /**
   * OauthIdentity create
   */
  export type OauthIdentityCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthIdentity
     */
    select?: OauthIdentitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthIdentityInclude<ExtArgs> | null
    /**
     * The data needed to create a OauthIdentity.
     */
    data: XOR<OauthIdentityCreateInput, OauthIdentityUncheckedCreateInput>
  }

  /**
   * OauthIdentity createMany
   */
  export type OauthIdentityCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many OauthIdentities.
     */
    data: OauthIdentityCreateManyInput | OauthIdentityCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * OauthIdentity createManyAndReturn
   */
  export type OauthIdentityCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthIdentity
     */
    select?: OauthIdentitySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many OauthIdentities.
     */
    data: OauthIdentityCreateManyInput | OauthIdentityCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthIdentityIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * OauthIdentity update
   */
  export type OauthIdentityUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthIdentity
     */
    select?: OauthIdentitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthIdentityInclude<ExtArgs> | null
    /**
     * The data needed to update a OauthIdentity.
     */
    data: XOR<OauthIdentityUpdateInput, OauthIdentityUncheckedUpdateInput>
    /**
     * Choose, which OauthIdentity to update.
     */
    where: OauthIdentityWhereUniqueInput
  }

  /**
   * OauthIdentity updateMany
   */
  export type OauthIdentityUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update OauthIdentities.
     */
    data: XOR<OauthIdentityUpdateManyMutationInput, OauthIdentityUncheckedUpdateManyInput>
    /**
     * Filter which OauthIdentities to update
     */
    where?: OauthIdentityWhereInput
  }

  /**
   * OauthIdentity upsert
   */
  export type OauthIdentityUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthIdentity
     */
    select?: OauthIdentitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthIdentityInclude<ExtArgs> | null
    /**
     * The filter to search for the OauthIdentity to update in case it exists.
     */
    where: OauthIdentityWhereUniqueInput
    /**
     * In case the OauthIdentity found by the `where` argument doesn't exist, create a new OauthIdentity with this data.
     */
    create: XOR<OauthIdentityCreateInput, OauthIdentityUncheckedCreateInput>
    /**
     * In case the OauthIdentity was found with the provided `where` argument, update it with this data.
     */
    update: XOR<OauthIdentityUpdateInput, OauthIdentityUncheckedUpdateInput>
  }

  /**
   * OauthIdentity delete
   */
  export type OauthIdentityDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthIdentity
     */
    select?: OauthIdentitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthIdentityInclude<ExtArgs> | null
    /**
     * Filter which OauthIdentity to delete.
     */
    where: OauthIdentityWhereUniqueInput
  }

  /**
   * OauthIdentity deleteMany
   */
  export type OauthIdentityDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which OauthIdentities to delete
     */
    where?: OauthIdentityWhereInput
  }

  /**
   * OauthIdentity without action
   */
  export type OauthIdentityDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the OauthIdentity
     */
    select?: OauthIdentitySelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: OauthIdentityInclude<ExtArgs> | null
  }


  /**
   * Model AuthAuditLog
   */

  export type AggregateAuthAuditLog = {
    _count: AuthAuditLogCountAggregateOutputType | null
    _min: AuthAuditLogMinAggregateOutputType | null
    _max: AuthAuditLogMaxAggregateOutputType | null
  }

  export type AuthAuditLogMinAggregateOutputType = {
    id: string | null
    userId: string | null
    emailAttempted: string | null
    eventType: $Enums.SecurityEventType | null
    flowIntent: $Enums.AuthFlowIntent | null
    nginxRequestId: string | null
    clientIp: string | null
    deviceFingerprintHash: string | null
    userAgent: string | null
    createdAt: Date | null
  }

  export type AuthAuditLogMaxAggregateOutputType = {
    id: string | null
    userId: string | null
    emailAttempted: string | null
    eventType: $Enums.SecurityEventType | null
    flowIntent: $Enums.AuthFlowIntent | null
    nginxRequestId: string | null
    clientIp: string | null
    deviceFingerprintHash: string | null
    userAgent: string | null
    createdAt: Date | null
  }

  export type AuthAuditLogCountAggregateOutputType = {
    id: number
    userId: number
    emailAttempted: number
    eventType: number
    flowIntent: number
    nginxRequestId: number
    clientIp: number
    deviceFingerprintHash: number
    userAgent: number
    metadata: number
    createdAt: number
    _all: number
  }


  export type AuthAuditLogMinAggregateInputType = {
    id?: true
    userId?: true
    emailAttempted?: true
    eventType?: true
    flowIntent?: true
    nginxRequestId?: true
    clientIp?: true
    deviceFingerprintHash?: true
    userAgent?: true
    createdAt?: true
  }

  export type AuthAuditLogMaxAggregateInputType = {
    id?: true
    userId?: true
    emailAttempted?: true
    eventType?: true
    flowIntent?: true
    nginxRequestId?: true
    clientIp?: true
    deviceFingerprintHash?: true
    userAgent?: true
    createdAt?: true
  }

  export type AuthAuditLogCountAggregateInputType = {
    id?: true
    userId?: true
    emailAttempted?: true
    eventType?: true
    flowIntent?: true
    nginxRequestId?: true
    clientIp?: true
    deviceFingerprintHash?: true
    userAgent?: true
    metadata?: true
    createdAt?: true
    _all?: true
  }

  export type AuthAuditLogAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuthAuditLog to aggregate.
     */
    where?: AuthAuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuthAuditLogs to fetch.
     */
    orderBy?: AuthAuditLogOrderByWithRelationInput | AuthAuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AuthAuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuthAuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuthAuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AuthAuditLogs
    **/
    _count?: true | AuthAuditLogCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AuthAuditLogMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AuthAuditLogMaxAggregateInputType
  }

  export type GetAuthAuditLogAggregateType<T extends AuthAuditLogAggregateArgs> = {
        [P in keyof T & keyof AggregateAuthAuditLog]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAuthAuditLog[P]>
      : GetScalarType<T[P], AggregateAuthAuditLog[P]>
  }




  export type AuthAuditLogGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AuthAuditLogWhereInput
    orderBy?: AuthAuditLogOrderByWithAggregationInput | AuthAuditLogOrderByWithAggregationInput[]
    by: AuthAuditLogScalarFieldEnum[] | AuthAuditLogScalarFieldEnum
    having?: AuthAuditLogScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AuthAuditLogCountAggregateInputType | true
    _min?: AuthAuditLogMinAggregateInputType
    _max?: AuthAuditLogMaxAggregateInputType
  }

  export type AuthAuditLogGroupByOutputType = {
    id: string
    userId: string | null
    emailAttempted: string | null
    eventType: $Enums.SecurityEventType
    flowIntent: $Enums.AuthFlowIntent | null
    nginxRequestId: string | null
    clientIp: string
    deviceFingerprintHash: string | null
    userAgent: string | null
    metadata: JsonValue | null
    createdAt: Date
    _count: AuthAuditLogCountAggregateOutputType | null
    _min: AuthAuditLogMinAggregateOutputType | null
    _max: AuthAuditLogMaxAggregateOutputType | null
  }

  type GetAuthAuditLogGroupByPayload<T extends AuthAuditLogGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AuthAuditLogGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AuthAuditLogGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AuthAuditLogGroupByOutputType[P]>
            : GetScalarType<T[P], AuthAuditLogGroupByOutputType[P]>
        }
      >
    >


  export type AuthAuditLogSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    emailAttempted?: boolean
    eventType?: boolean
    flowIntent?: boolean
    nginxRequestId?: boolean
    clientIp?: boolean
    deviceFingerprintHash?: boolean
    userAgent?: boolean
    metadata?: boolean
    createdAt?: boolean
    user?: boolean | AuthAuditLog$userArgs<ExtArgs>
  }, ExtArgs["result"]["authAuditLog"]>

  export type AuthAuditLogSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    userId?: boolean
    emailAttempted?: boolean
    eventType?: boolean
    flowIntent?: boolean
    nginxRequestId?: boolean
    clientIp?: boolean
    deviceFingerprintHash?: boolean
    userAgent?: boolean
    metadata?: boolean
    createdAt?: boolean
    user?: boolean | AuthAuditLog$userArgs<ExtArgs>
  }, ExtArgs["result"]["authAuditLog"]>

  export type AuthAuditLogSelectScalar = {
    id?: boolean
    userId?: boolean
    emailAttempted?: boolean
    eventType?: boolean
    flowIntent?: boolean
    nginxRequestId?: boolean
    clientIp?: boolean
    deviceFingerprintHash?: boolean
    userAgent?: boolean
    metadata?: boolean
    createdAt?: boolean
  }

  export type AuthAuditLogInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | AuthAuditLog$userArgs<ExtArgs>
  }
  export type AuthAuditLogIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    user?: boolean | AuthAuditLog$userArgs<ExtArgs>
  }

  export type $AuthAuditLogPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AuthAuditLog"
    objects: {
      user: Prisma.$IdentifierPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: string
      userId: string | null
      emailAttempted: string | null
      eventType: $Enums.SecurityEventType
      flowIntent: $Enums.AuthFlowIntent | null
      nginxRequestId: string | null
      clientIp: string
      deviceFingerprintHash: string | null
      userAgent: string | null
      metadata: Prisma.JsonValue | null
      createdAt: Date
    }, ExtArgs["result"]["authAuditLog"]>
    composites: {}
  }

  type AuthAuditLogGetPayload<S extends boolean | null | undefined | AuthAuditLogDefaultArgs> = $Result.GetResult<Prisma.$AuthAuditLogPayload, S>

  type AuthAuditLogCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<AuthAuditLogFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: AuthAuditLogCountAggregateInputType | true
    }

  export interface AuthAuditLogDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AuthAuditLog'], meta: { name: 'AuthAuditLog' } }
    /**
     * Find zero or one AuthAuditLog that matches the filter.
     * @param {AuthAuditLogFindUniqueArgs} args - Arguments to find a AuthAuditLog
     * @example
     * // Get one AuthAuditLog
     * const authAuditLog = await prisma.authAuditLog.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AuthAuditLogFindUniqueArgs>(args: SelectSubset<T, AuthAuditLogFindUniqueArgs<ExtArgs>>): Prisma__AuthAuditLogClient<$Result.GetResult<Prisma.$AuthAuditLogPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one AuthAuditLog that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {AuthAuditLogFindUniqueOrThrowArgs} args - Arguments to find a AuthAuditLog
     * @example
     * // Get one AuthAuditLog
     * const authAuditLog = await prisma.authAuditLog.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AuthAuditLogFindUniqueOrThrowArgs>(args: SelectSubset<T, AuthAuditLogFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AuthAuditLogClient<$Result.GetResult<Prisma.$AuthAuditLogPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first AuthAuditLog that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuthAuditLogFindFirstArgs} args - Arguments to find a AuthAuditLog
     * @example
     * // Get one AuthAuditLog
     * const authAuditLog = await prisma.authAuditLog.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AuthAuditLogFindFirstArgs>(args?: SelectSubset<T, AuthAuditLogFindFirstArgs<ExtArgs>>): Prisma__AuthAuditLogClient<$Result.GetResult<Prisma.$AuthAuditLogPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first AuthAuditLog that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuthAuditLogFindFirstOrThrowArgs} args - Arguments to find a AuthAuditLog
     * @example
     * // Get one AuthAuditLog
     * const authAuditLog = await prisma.authAuditLog.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AuthAuditLogFindFirstOrThrowArgs>(args?: SelectSubset<T, AuthAuditLogFindFirstOrThrowArgs<ExtArgs>>): Prisma__AuthAuditLogClient<$Result.GetResult<Prisma.$AuthAuditLogPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more AuthAuditLogs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuthAuditLogFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AuthAuditLogs
     * const authAuditLogs = await prisma.authAuditLog.findMany()
     * 
     * // Get first 10 AuthAuditLogs
     * const authAuditLogs = await prisma.authAuditLog.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const authAuditLogWithIdOnly = await prisma.authAuditLog.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AuthAuditLogFindManyArgs>(args?: SelectSubset<T, AuthAuditLogFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuthAuditLogPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a AuthAuditLog.
     * @param {AuthAuditLogCreateArgs} args - Arguments to create a AuthAuditLog.
     * @example
     * // Create one AuthAuditLog
     * const AuthAuditLog = await prisma.authAuditLog.create({
     *   data: {
     *     // ... data to create a AuthAuditLog
     *   }
     * })
     * 
     */
    create<T extends AuthAuditLogCreateArgs>(args: SelectSubset<T, AuthAuditLogCreateArgs<ExtArgs>>): Prisma__AuthAuditLogClient<$Result.GetResult<Prisma.$AuthAuditLogPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many AuthAuditLogs.
     * @param {AuthAuditLogCreateManyArgs} args - Arguments to create many AuthAuditLogs.
     * @example
     * // Create many AuthAuditLogs
     * const authAuditLog = await prisma.authAuditLog.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AuthAuditLogCreateManyArgs>(args?: SelectSubset<T, AuthAuditLogCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AuthAuditLogs and returns the data saved in the database.
     * @param {AuthAuditLogCreateManyAndReturnArgs} args - Arguments to create many AuthAuditLogs.
     * @example
     * // Create many AuthAuditLogs
     * const authAuditLog = await prisma.authAuditLog.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AuthAuditLogs and only return the `id`
     * const authAuditLogWithIdOnly = await prisma.authAuditLog.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AuthAuditLogCreateManyAndReturnArgs>(args?: SelectSubset<T, AuthAuditLogCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AuthAuditLogPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a AuthAuditLog.
     * @param {AuthAuditLogDeleteArgs} args - Arguments to delete one AuthAuditLog.
     * @example
     * // Delete one AuthAuditLog
     * const AuthAuditLog = await prisma.authAuditLog.delete({
     *   where: {
     *     // ... filter to delete one AuthAuditLog
     *   }
     * })
     * 
     */
    delete<T extends AuthAuditLogDeleteArgs>(args: SelectSubset<T, AuthAuditLogDeleteArgs<ExtArgs>>): Prisma__AuthAuditLogClient<$Result.GetResult<Prisma.$AuthAuditLogPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one AuthAuditLog.
     * @param {AuthAuditLogUpdateArgs} args - Arguments to update one AuthAuditLog.
     * @example
     * // Update one AuthAuditLog
     * const authAuditLog = await prisma.authAuditLog.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AuthAuditLogUpdateArgs>(args: SelectSubset<T, AuthAuditLogUpdateArgs<ExtArgs>>): Prisma__AuthAuditLogClient<$Result.GetResult<Prisma.$AuthAuditLogPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more AuthAuditLogs.
     * @param {AuthAuditLogDeleteManyArgs} args - Arguments to filter AuthAuditLogs to delete.
     * @example
     * // Delete a few AuthAuditLogs
     * const { count } = await prisma.authAuditLog.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AuthAuditLogDeleteManyArgs>(args?: SelectSubset<T, AuthAuditLogDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AuthAuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuthAuditLogUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AuthAuditLogs
     * const authAuditLog = await prisma.authAuditLog.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AuthAuditLogUpdateManyArgs>(args: SelectSubset<T, AuthAuditLogUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one AuthAuditLog.
     * @param {AuthAuditLogUpsertArgs} args - Arguments to update or create a AuthAuditLog.
     * @example
     * // Update or create a AuthAuditLog
     * const authAuditLog = await prisma.authAuditLog.upsert({
     *   create: {
     *     // ... data to create a AuthAuditLog
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AuthAuditLog we want to update
     *   }
     * })
     */
    upsert<T extends AuthAuditLogUpsertArgs>(args: SelectSubset<T, AuthAuditLogUpsertArgs<ExtArgs>>): Prisma__AuthAuditLogClient<$Result.GetResult<Prisma.$AuthAuditLogPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of AuthAuditLogs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuthAuditLogCountArgs} args - Arguments to filter AuthAuditLogs to count.
     * @example
     * // Count the number of AuthAuditLogs
     * const count = await prisma.authAuditLog.count({
     *   where: {
     *     // ... the filter for the AuthAuditLogs we want to count
     *   }
     * })
    **/
    count<T extends AuthAuditLogCountArgs>(
      args?: Subset<T, AuthAuditLogCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AuthAuditLogCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AuthAuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuthAuditLogAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AuthAuditLogAggregateArgs>(args: Subset<T, AuthAuditLogAggregateArgs>): Prisma.PrismaPromise<GetAuthAuditLogAggregateType<T>>

    /**
     * Group by AuthAuditLog.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AuthAuditLogGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AuthAuditLogGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AuthAuditLogGroupByArgs['orderBy'] }
        : { orderBy?: AuthAuditLogGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AuthAuditLogGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAuthAuditLogGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AuthAuditLog model
   */
  readonly fields: AuthAuditLogFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AuthAuditLog.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AuthAuditLogClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    user<T extends AuthAuditLog$userArgs<ExtArgs> = {}>(args?: Subset<T, AuthAuditLog$userArgs<ExtArgs>>): Prisma__IdentifierClient<$Result.GetResult<Prisma.$IdentifierPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AuthAuditLog model
   */ 
  interface AuthAuditLogFieldRefs {
    readonly id: FieldRef<"AuthAuditLog", 'String'>
    readonly userId: FieldRef<"AuthAuditLog", 'String'>
    readonly emailAttempted: FieldRef<"AuthAuditLog", 'String'>
    readonly eventType: FieldRef<"AuthAuditLog", 'SecurityEventType'>
    readonly flowIntent: FieldRef<"AuthAuditLog", 'AuthFlowIntent'>
    readonly nginxRequestId: FieldRef<"AuthAuditLog", 'String'>
    readonly clientIp: FieldRef<"AuthAuditLog", 'String'>
    readonly deviceFingerprintHash: FieldRef<"AuthAuditLog", 'String'>
    readonly userAgent: FieldRef<"AuthAuditLog", 'String'>
    readonly metadata: FieldRef<"AuthAuditLog", 'Json'>
    readonly createdAt: FieldRef<"AuthAuditLog", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AuthAuditLog findUnique
   */
  export type AuthAuditLogFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthAuditLog
     */
    select?: AuthAuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuthAuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuthAuditLog to fetch.
     */
    where: AuthAuditLogWhereUniqueInput
  }

  /**
   * AuthAuditLog findUniqueOrThrow
   */
  export type AuthAuditLogFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthAuditLog
     */
    select?: AuthAuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuthAuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuthAuditLog to fetch.
     */
    where: AuthAuditLogWhereUniqueInput
  }

  /**
   * AuthAuditLog findFirst
   */
  export type AuthAuditLogFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthAuditLog
     */
    select?: AuthAuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuthAuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuthAuditLog to fetch.
     */
    where?: AuthAuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuthAuditLogs to fetch.
     */
    orderBy?: AuthAuditLogOrderByWithRelationInput | AuthAuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuthAuditLogs.
     */
    cursor?: AuthAuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuthAuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuthAuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuthAuditLogs.
     */
    distinct?: AuthAuditLogScalarFieldEnum | AuthAuditLogScalarFieldEnum[]
  }

  /**
   * AuthAuditLog findFirstOrThrow
   */
  export type AuthAuditLogFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthAuditLog
     */
    select?: AuthAuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuthAuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuthAuditLog to fetch.
     */
    where?: AuthAuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuthAuditLogs to fetch.
     */
    orderBy?: AuthAuditLogOrderByWithRelationInput | AuthAuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AuthAuditLogs.
     */
    cursor?: AuthAuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuthAuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuthAuditLogs.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AuthAuditLogs.
     */
    distinct?: AuthAuditLogScalarFieldEnum | AuthAuditLogScalarFieldEnum[]
  }

  /**
   * AuthAuditLog findMany
   */
  export type AuthAuditLogFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthAuditLog
     */
    select?: AuthAuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuthAuditLogInclude<ExtArgs> | null
    /**
     * Filter, which AuthAuditLogs to fetch.
     */
    where?: AuthAuditLogWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AuthAuditLogs to fetch.
     */
    orderBy?: AuthAuditLogOrderByWithRelationInput | AuthAuditLogOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AuthAuditLogs.
     */
    cursor?: AuthAuditLogWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AuthAuditLogs from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AuthAuditLogs.
     */
    skip?: number
    distinct?: AuthAuditLogScalarFieldEnum | AuthAuditLogScalarFieldEnum[]
  }

  /**
   * AuthAuditLog create
   */
  export type AuthAuditLogCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthAuditLog
     */
    select?: AuthAuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuthAuditLogInclude<ExtArgs> | null
    /**
     * The data needed to create a AuthAuditLog.
     */
    data: XOR<AuthAuditLogCreateInput, AuthAuditLogUncheckedCreateInput>
  }

  /**
   * AuthAuditLog createMany
   */
  export type AuthAuditLogCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AuthAuditLogs.
     */
    data: AuthAuditLogCreateManyInput | AuthAuditLogCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AuthAuditLog createManyAndReturn
   */
  export type AuthAuditLogCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthAuditLog
     */
    select?: AuthAuditLogSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many AuthAuditLogs.
     */
    data: AuthAuditLogCreateManyInput | AuthAuditLogCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuthAuditLogIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AuthAuditLog update
   */
  export type AuthAuditLogUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthAuditLog
     */
    select?: AuthAuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuthAuditLogInclude<ExtArgs> | null
    /**
     * The data needed to update a AuthAuditLog.
     */
    data: XOR<AuthAuditLogUpdateInput, AuthAuditLogUncheckedUpdateInput>
    /**
     * Choose, which AuthAuditLog to update.
     */
    where: AuthAuditLogWhereUniqueInput
  }

  /**
   * AuthAuditLog updateMany
   */
  export type AuthAuditLogUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AuthAuditLogs.
     */
    data: XOR<AuthAuditLogUpdateManyMutationInput, AuthAuditLogUncheckedUpdateManyInput>
    /**
     * Filter which AuthAuditLogs to update
     */
    where?: AuthAuditLogWhereInput
  }

  /**
   * AuthAuditLog upsert
   */
  export type AuthAuditLogUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthAuditLog
     */
    select?: AuthAuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuthAuditLogInclude<ExtArgs> | null
    /**
     * The filter to search for the AuthAuditLog to update in case it exists.
     */
    where: AuthAuditLogWhereUniqueInput
    /**
     * In case the AuthAuditLog found by the `where` argument doesn't exist, create a new AuthAuditLog with this data.
     */
    create: XOR<AuthAuditLogCreateInput, AuthAuditLogUncheckedCreateInput>
    /**
     * In case the AuthAuditLog was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AuthAuditLogUpdateInput, AuthAuditLogUncheckedUpdateInput>
  }

  /**
   * AuthAuditLog delete
   */
  export type AuthAuditLogDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthAuditLog
     */
    select?: AuthAuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuthAuditLogInclude<ExtArgs> | null
    /**
     * Filter which AuthAuditLog to delete.
     */
    where: AuthAuditLogWhereUniqueInput
  }

  /**
   * AuthAuditLog deleteMany
   */
  export type AuthAuditLogDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AuthAuditLogs to delete
     */
    where?: AuthAuditLogWhereInput
  }

  /**
   * AuthAuditLog.user
   */
  export type AuthAuditLog$userArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Identifier
     */
    select?: IdentifierSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: IdentifierInclude<ExtArgs> | null
    where?: IdentifierWhereInput
  }

  /**
   * AuthAuditLog without action
   */
  export type AuthAuditLogDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AuthAuditLog
     */
    select?: AuthAuditLogSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AuthAuditLogInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const IdentifierScalarFieldEnum: {
    id: 'id',
    name: 'name',
    email: 'email',
    password: 'password',
    image: 'image',
    role: 'role',
    isVerified: 'isVerified',
    emailVerifiedAt: 'emailVerifiedAt',
    phoneNumber: 'phoneNumber',
    phoneVerifiedAt: 'phoneVerifiedAt',
    accountStatus: 'accountStatus',
    passwordChangedAt: 'passwordChangedAt',
    suspendedAt: 'suspendedAt',
    suspensionReason: 'suspensionReason',
    blockedAt: 'blockedAt',
    blockedReason: 'blockedReason',
    deletedAt: 'deletedAt',
    mfaFailedAttempts: 'mfaFailedAttempts',
    mfaLastFailedAt: 'mfaLastFailedAt',
    mfaLockedUntil: 'mfaLockedUntil',
    lastLoginAt: 'lastLoginAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type IdentifierScalarFieldEnum = (typeof IdentifierScalarFieldEnum)[keyof typeof IdentifierScalarFieldEnum]


  export const SignupRiskEvaluationScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    emailNormalized: 'emailNormalized',
    flowIntent: 'flowIntent',
    edgeRequestId: 'edgeRequestId',
    wafBotScore: 'wafBotScore',
    wafBotSignals: 'wafBotSignals',
    wafIpReputation: 'wafIpReputation',
    wafSecurityAction: 'wafSecurityAction',
    wafChallengeType: 'wafChallengeType',
    wafChallengeStatus: 'wafChallengeStatus',
    wafRateLimitTriggered: 'wafRateLimitTriggered',
    nginxRequestId: 'nginxRequestId',
    clientIp: 'clientIp',
    peerIp: 'peerIp',
    requestMethod: 'requestMethod',
    requestUri: 'requestUri',
    connectionConcurrency: 'connectionConcurrency',
    connectionLimitStatus: 'connectionLimitStatus',
    localRateLimitOutcome: 'localRateLimitOutcome',
    gatewayRequestId: 'gatewayRequestId',
    gatewayRateLimitStatus: 'gatewayRateLimitStatus',
    gatewayPolicyStatus: 'gatewayPolicyStatus',
    upstreamService: 'upstreamService',
    deviceFingerprintHash: 'deviceFingerprintHash',
    userAgent: 'userAgent',
    coarseLocation: 'coarseLocation',
    isDisposableEmail: 'isDisposableEmail',
    isRateOrSubnetSurge: 'isRateOrSubnetSurge',
    totalRiskScore: 'totalRiskScore',
    decision: 'decision',
    riskOtpChallengeId: 'riskOtpChallengeId',
    riskOtpPassed: 'riskOtpPassed',
    createdAt: 'createdAt'
  };

  export type SignupRiskEvaluationScalarFieldEnum = (typeof SignupRiskEvaluationScalarFieldEnum)[keyof typeof SignupRiskEvaluationScalarFieldEnum]


  export const OtpChallengeScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    emailNormalized: 'emailNormalized',
    purpose: 'purpose',
    originatingFlow: 'originatingFlow',
    originatingFlowIntent: 'originatingFlowIntent',
    otpHash: 'otpHash',
    attempts: 'attempts',
    maxAttempts: 'maxAttempts',
    isLocked: 'isLocked',
    pendingOauthProvider: 'pendingOauthProvider',
    pendingOauthSub: 'pendingOauthSub',
    pendingOauthName: 'pendingOauthName',
    requestIp: 'requestIp',
    deviceFingerprintHash: 'deviceFingerprintHash',
    expiresAt: 'expiresAt',
    usedAt: 'usedAt',
    revokedAt: 'revokedAt',
    createdAt: 'createdAt'
  };

  export type OtpChallengeScalarFieldEnum = (typeof OtpChallengeScalarFieldEnum)[keyof typeof OtpChallengeScalarFieldEnum]


  export const PasswordResetTokenScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    otpChallengeId: 'otpChallengeId',
    tokenHash: 'tokenHash',
    expiresAt: 'expiresAt',
    usedAt: 'usedAt',
    revokedAt: 'revokedAt',
    createdAt: 'createdAt'
  };

  export type PasswordResetTokenScalarFieldEnum = (typeof PasswordResetTokenScalarFieldEnum)[keyof typeof PasswordResetTokenScalarFieldEnum]


  export const TrustedDeviceScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    deviceFingerprintHash: 'deviceFingerprintHash',
    browser: 'browser',
    os: 'os',
    userAgent: 'userAgent',
    lastIp: 'lastIp',
    coarseLocation: 'coarseLocation',
    isInitialSignupDevice: 'isInitialSignupDevice',
    isRevoked: 'isRevoked',
    lastSeenAt: 'lastSeenAt',
    trustedUntil: 'trustedUntil',
    createdAt: 'createdAt'
  };

  export type TrustedDeviceScalarFieldEnum = (typeof TrustedDeviceScalarFieldEnum)[keyof typeof TrustedDeviceScalarFieldEnum]


  export const UserSessionScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    trustedDeviceId: 'trustedDeviceId',
    familyId: 'familyId',
    clientIp: 'clientIp',
    deviceFingerprintHash: 'deviceFingerprintHash',
    isActive: 'isActive',
    revokedAt: 'revokedAt',
    revokeReason: 'revokeReason',
    lastActiveAt: 'lastActiveAt',
    expiresAt: 'expiresAt',
    createdAt: 'createdAt'
  };

  export type UserSessionScalarFieldEnum = (typeof UserSessionScalarFieldEnum)[keyof typeof UserSessionScalarFieldEnum]


  export const RefreshTokenScalarFieldEnum: {
    id: 'id',
    sessionId: 'sessionId',
    userId: 'userId',
    familyId: 'familyId',
    tokenHash: 'tokenHash',
    parentTokenId: 'parentTokenId',
    isRevoked: 'isRevoked',
    usedAt: 'usedAt',
    revokedAt: 'revokedAt',
    expiresAt: 'expiresAt',
    createdAt: 'createdAt'
  };

  export type RefreshTokenScalarFieldEnum = (typeof RefreshTokenScalarFieldEnum)[keyof typeof RefreshTokenScalarFieldEnum]


  export const OauthPkceStateScalarFieldEnum: {
    id: 'id',
    stateHash: 'stateHash',
    codeVerifierEncrypted: 'codeVerifierEncrypted',
    codeChallenge: 'codeChallenge',
    codeChallengeMethod: 'codeChallengeMethod',
    flowIntent: 'flowIntent',
    wasRiskChecked: 'wasRiskChecked',
    riskEvaluationId: 'riskEvaluationId',
    redirectUri: 'redirectUri',
    clientIp: 'clientIp',
    deviceFingerprintHash: 'deviceFingerprintHash',
    userAgent: 'userAgent',
    expiresAt: 'expiresAt',
    consumedAt: 'consumedAt',
    createdAt: 'createdAt'
  };

  export type OauthPkceStateScalarFieldEnum = (typeof OauthPkceStateScalarFieldEnum)[keyof typeof OauthPkceStateScalarFieldEnum]


  export const OauthIdentityScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    provider: 'provider',
    providerUserId: 'providerUserId',
    googleSub: 'googleSub',
    providerEmail: 'providerEmail',
    providerEmailVerified: 'providerEmailVerified',
    providerName: 'providerName',
    linkedVia: 'linkedVia',
    lastUsedAt: 'lastUsedAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type OauthIdentityScalarFieldEnum = (typeof OauthIdentityScalarFieldEnum)[keyof typeof OauthIdentityScalarFieldEnum]


  export const AuthAuditLogScalarFieldEnum: {
    id: 'id',
    userId: 'userId',
    emailAttempted: 'emailAttempted',
    eventType: 'eventType',
    flowIntent: 'flowIntent',
    nginxRequestId: 'nginxRequestId',
    clientIp: 'clientIp',
    deviceFingerprintHash: 'deviceFingerprintHash',
    userAgent: 'userAgent',
    metadata: 'metadata',
    createdAt: 'createdAt'
  };

  export type AuthAuditLogScalarFieldEnum = (typeof AuthAuditLogScalarFieldEnum)[keyof typeof AuthAuditLogScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'UserRole'
   */
  export type EnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole'>
    


  /**
   * Reference to a field of type 'UserRole[]'
   */
  export type ListEnumUserRoleFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'UserRole[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'AuthAccountStatus'
   */
  export type EnumAuthAccountStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AuthAccountStatus'>
    


  /**
   * Reference to a field of type 'AuthAccountStatus[]'
   */
  export type ListEnumAuthAccountStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AuthAccountStatus[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'AuthFlowIntent'
   */
  export type EnumAuthFlowIntentFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AuthFlowIntent'>
    


  /**
   * Reference to a field of type 'AuthFlowIntent[]'
   */
  export type ListEnumAuthFlowIntentFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'AuthFlowIntent[]'>
    


  /**
   * Reference to a field of type 'WafSecurityAction'
   */
  export type EnumWafSecurityActionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WafSecurityAction'>
    


  /**
   * Reference to a field of type 'WafSecurityAction[]'
   */
  export type ListEnumWafSecurityActionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WafSecurityAction[]'>
    


  /**
   * Reference to a field of type 'WafChallengeType'
   */
  export type EnumWafChallengeTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WafChallengeType'>
    


  /**
   * Reference to a field of type 'WafChallengeType[]'
   */
  export type ListEnumWafChallengeTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WafChallengeType[]'>
    


  /**
   * Reference to a field of type 'WafChallengeStatus'
   */
  export type EnumWafChallengeStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WafChallengeStatus'>
    


  /**
   * Reference to a field of type 'WafChallengeStatus[]'
   */
  export type ListEnumWafChallengeStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'WafChallengeStatus[]'>
    


  /**
   * Reference to a field of type 'NginxLimitStatus'
   */
  export type EnumNginxLimitStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'NginxLimitStatus'>
    


  /**
   * Reference to a field of type 'NginxLimitStatus[]'
   */
  export type ListEnumNginxLimitStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'NginxLimitStatus[]'>
    


  /**
   * Reference to a field of type 'GatewayDecisionStatus'
   */
  export type EnumGatewayDecisionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'GatewayDecisionStatus'>
    


  /**
   * Reference to a field of type 'GatewayDecisionStatus[]'
   */
  export type ListEnumGatewayDecisionStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'GatewayDecisionStatus[]'>
    


  /**
   * Reference to a field of type 'GatewayPolicyStatus'
   */
  export type EnumGatewayPolicyStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'GatewayPolicyStatus'>
    


  /**
   * Reference to a field of type 'GatewayPolicyStatus[]'
   */
  export type ListEnumGatewayPolicyStatusFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'GatewayPolicyStatus[]'>
    


  /**
   * Reference to a field of type 'RiskDecision'
   */
  export type EnumRiskDecisionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RiskDecision'>
    


  /**
   * Reference to a field of type 'RiskDecision[]'
   */
  export type ListEnumRiskDecisionFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'RiskDecision[]'>
    


  /**
   * Reference to a field of type 'OtpPurpose'
   */
  export type EnumOtpPurposeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OtpPurpose'>
    


  /**
   * Reference to a field of type 'OtpPurpose[]'
   */
  export type ListEnumOtpPurposeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OtpPurpose[]'>
    


  /**
   * Reference to a field of type 'OtpOriginatingFlow'
   */
  export type EnumOtpOriginatingFlowFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OtpOriginatingFlow'>
    


  /**
   * Reference to a field of type 'OtpOriginatingFlow[]'
   */
  export type ListEnumOtpOriginatingFlowFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OtpOriginatingFlow[]'>
    


  /**
   * Reference to a field of type 'OauthProvider'
   */
  export type EnumOauthProviderFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OauthProvider'>
    


  /**
   * Reference to a field of type 'OauthProvider[]'
   */
  export type ListEnumOauthProviderFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OauthProvider[]'>
    


  /**
   * Reference to a field of type 'SessionRevokeReason'
   */
  export type EnumSessionRevokeReasonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SessionRevokeReason'>
    


  /**
   * Reference to a field of type 'SessionRevokeReason[]'
   */
  export type ListEnumSessionRevokeReasonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SessionRevokeReason[]'>
    


  /**
   * Reference to a field of type 'OauthLinkMethod'
   */
  export type EnumOauthLinkMethodFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OauthLinkMethod'>
    


  /**
   * Reference to a field of type 'OauthLinkMethod[]'
   */
  export type ListEnumOauthLinkMethodFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'OauthLinkMethod[]'>
    


  /**
   * Reference to a field of type 'SecurityEventType'
   */
  export type EnumSecurityEventTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SecurityEventType'>
    


  /**
   * Reference to a field of type 'SecurityEventType[]'
   */
  export type ListEnumSecurityEventTypeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'SecurityEventType[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type IdentifierWhereInput = {
    AND?: IdentifierWhereInput | IdentifierWhereInput[]
    OR?: IdentifierWhereInput[]
    NOT?: IdentifierWhereInput | IdentifierWhereInput[]
    id?: UuidFilter<"Identifier"> | string
    name?: StringFilter<"Identifier"> | string
    email?: StringFilter<"Identifier"> | string
    password?: StringNullableFilter<"Identifier"> | string | null
    image?: StringNullableFilter<"Identifier"> | string | null
    role?: EnumUserRoleFilter<"Identifier"> | $Enums.UserRole
    isVerified?: BoolFilter<"Identifier"> | boolean
    emailVerifiedAt?: DateTimeNullableFilter<"Identifier"> | Date | string | null
    phoneNumber?: StringNullableFilter<"Identifier"> | string | null
    phoneVerifiedAt?: DateTimeNullableFilter<"Identifier"> | Date | string | null
    accountStatus?: EnumAuthAccountStatusFilter<"Identifier"> | $Enums.AuthAccountStatus
    passwordChangedAt?: DateTimeNullableFilter<"Identifier"> | Date | string | null
    suspendedAt?: DateTimeNullableFilter<"Identifier"> | Date | string | null
    suspensionReason?: StringNullableFilter<"Identifier"> | string | null
    blockedAt?: DateTimeNullableFilter<"Identifier"> | Date | string | null
    blockedReason?: StringNullableFilter<"Identifier"> | string | null
    deletedAt?: DateTimeNullableFilter<"Identifier"> | Date | string | null
    mfaFailedAttempts?: IntFilter<"Identifier"> | number
    mfaLastFailedAt?: DateTimeNullableFilter<"Identifier"> | Date | string | null
    mfaLockedUntil?: DateTimeNullableFilter<"Identifier"> | Date | string | null
    lastLoginAt?: DateTimeNullableFilter<"Identifier"> | Date | string | null
    createdAt?: DateTimeFilter<"Identifier"> | Date | string
    updatedAt?: DateTimeFilter<"Identifier"> | Date | string
    signupRiskEvaluations?: SignupRiskEvaluationListRelationFilter
    otpChallenges?: OtpChallengeListRelationFilter
    trustedDevices?: TrustedDeviceListRelationFilter
    sessions?: UserSessionListRelationFilter
    refreshTokens?: RefreshTokenListRelationFilter
    oauthIdentities?: OauthIdentityListRelationFilter
    authAuditLogs?: AuthAuditLogListRelationFilter
    passwordResetTokens?: PasswordResetTokenListRelationFilter
  }

  export type IdentifierOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrderInput | SortOrder
    image?: SortOrderInput | SortOrder
    role?: SortOrder
    isVerified?: SortOrder
    emailVerifiedAt?: SortOrderInput | SortOrder
    phoneNumber?: SortOrderInput | SortOrder
    phoneVerifiedAt?: SortOrderInput | SortOrder
    accountStatus?: SortOrder
    passwordChangedAt?: SortOrderInput | SortOrder
    suspendedAt?: SortOrderInput | SortOrder
    suspensionReason?: SortOrderInput | SortOrder
    blockedAt?: SortOrderInput | SortOrder
    blockedReason?: SortOrderInput | SortOrder
    deletedAt?: SortOrderInput | SortOrder
    mfaFailedAttempts?: SortOrder
    mfaLastFailedAt?: SortOrderInput | SortOrder
    mfaLockedUntil?: SortOrderInput | SortOrder
    lastLoginAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    signupRiskEvaluations?: SignupRiskEvaluationOrderByRelationAggregateInput
    otpChallenges?: OtpChallengeOrderByRelationAggregateInput
    trustedDevices?: TrustedDeviceOrderByRelationAggregateInput
    sessions?: UserSessionOrderByRelationAggregateInput
    refreshTokens?: RefreshTokenOrderByRelationAggregateInput
    oauthIdentities?: OauthIdentityOrderByRelationAggregateInput
    authAuditLogs?: AuthAuditLogOrderByRelationAggregateInput
    passwordResetTokens?: PasswordResetTokenOrderByRelationAggregateInput
  }

  export type IdentifierWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    email?: string
    AND?: IdentifierWhereInput | IdentifierWhereInput[]
    OR?: IdentifierWhereInput[]
    NOT?: IdentifierWhereInput | IdentifierWhereInput[]
    name?: StringFilter<"Identifier"> | string
    password?: StringNullableFilter<"Identifier"> | string | null
    image?: StringNullableFilter<"Identifier"> | string | null
    role?: EnumUserRoleFilter<"Identifier"> | $Enums.UserRole
    isVerified?: BoolFilter<"Identifier"> | boolean
    emailVerifiedAt?: DateTimeNullableFilter<"Identifier"> | Date | string | null
    phoneNumber?: StringNullableFilter<"Identifier"> | string | null
    phoneVerifiedAt?: DateTimeNullableFilter<"Identifier"> | Date | string | null
    accountStatus?: EnumAuthAccountStatusFilter<"Identifier"> | $Enums.AuthAccountStatus
    passwordChangedAt?: DateTimeNullableFilter<"Identifier"> | Date | string | null
    suspendedAt?: DateTimeNullableFilter<"Identifier"> | Date | string | null
    suspensionReason?: StringNullableFilter<"Identifier"> | string | null
    blockedAt?: DateTimeNullableFilter<"Identifier"> | Date | string | null
    blockedReason?: StringNullableFilter<"Identifier"> | string | null
    deletedAt?: DateTimeNullableFilter<"Identifier"> | Date | string | null
    mfaFailedAttempts?: IntFilter<"Identifier"> | number
    mfaLastFailedAt?: DateTimeNullableFilter<"Identifier"> | Date | string | null
    mfaLockedUntil?: DateTimeNullableFilter<"Identifier"> | Date | string | null
    lastLoginAt?: DateTimeNullableFilter<"Identifier"> | Date | string | null
    createdAt?: DateTimeFilter<"Identifier"> | Date | string
    updatedAt?: DateTimeFilter<"Identifier"> | Date | string
    signupRiskEvaluations?: SignupRiskEvaluationListRelationFilter
    otpChallenges?: OtpChallengeListRelationFilter
    trustedDevices?: TrustedDeviceListRelationFilter
    sessions?: UserSessionListRelationFilter
    refreshTokens?: RefreshTokenListRelationFilter
    oauthIdentities?: OauthIdentityListRelationFilter
    authAuditLogs?: AuthAuditLogListRelationFilter
    passwordResetTokens?: PasswordResetTokenListRelationFilter
  }, "id" | "email">

  export type IdentifierOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrderInput | SortOrder
    image?: SortOrderInput | SortOrder
    role?: SortOrder
    isVerified?: SortOrder
    emailVerifiedAt?: SortOrderInput | SortOrder
    phoneNumber?: SortOrderInput | SortOrder
    phoneVerifiedAt?: SortOrderInput | SortOrder
    accountStatus?: SortOrder
    passwordChangedAt?: SortOrderInput | SortOrder
    suspendedAt?: SortOrderInput | SortOrder
    suspensionReason?: SortOrderInput | SortOrder
    blockedAt?: SortOrderInput | SortOrder
    blockedReason?: SortOrderInput | SortOrder
    deletedAt?: SortOrderInput | SortOrder
    mfaFailedAttempts?: SortOrder
    mfaLastFailedAt?: SortOrderInput | SortOrder
    mfaLockedUntil?: SortOrderInput | SortOrder
    lastLoginAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: IdentifierCountOrderByAggregateInput
    _avg?: IdentifierAvgOrderByAggregateInput
    _max?: IdentifierMaxOrderByAggregateInput
    _min?: IdentifierMinOrderByAggregateInput
    _sum?: IdentifierSumOrderByAggregateInput
  }

  export type IdentifierScalarWhereWithAggregatesInput = {
    AND?: IdentifierScalarWhereWithAggregatesInput | IdentifierScalarWhereWithAggregatesInput[]
    OR?: IdentifierScalarWhereWithAggregatesInput[]
    NOT?: IdentifierScalarWhereWithAggregatesInput | IdentifierScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"Identifier"> | string
    name?: StringWithAggregatesFilter<"Identifier"> | string
    email?: StringWithAggregatesFilter<"Identifier"> | string
    password?: StringNullableWithAggregatesFilter<"Identifier"> | string | null
    image?: StringNullableWithAggregatesFilter<"Identifier"> | string | null
    role?: EnumUserRoleWithAggregatesFilter<"Identifier"> | $Enums.UserRole
    isVerified?: BoolWithAggregatesFilter<"Identifier"> | boolean
    emailVerifiedAt?: DateTimeNullableWithAggregatesFilter<"Identifier"> | Date | string | null
    phoneNumber?: StringNullableWithAggregatesFilter<"Identifier"> | string | null
    phoneVerifiedAt?: DateTimeNullableWithAggregatesFilter<"Identifier"> | Date | string | null
    accountStatus?: EnumAuthAccountStatusWithAggregatesFilter<"Identifier"> | $Enums.AuthAccountStatus
    passwordChangedAt?: DateTimeNullableWithAggregatesFilter<"Identifier"> | Date | string | null
    suspendedAt?: DateTimeNullableWithAggregatesFilter<"Identifier"> | Date | string | null
    suspensionReason?: StringNullableWithAggregatesFilter<"Identifier"> | string | null
    blockedAt?: DateTimeNullableWithAggregatesFilter<"Identifier"> | Date | string | null
    blockedReason?: StringNullableWithAggregatesFilter<"Identifier"> | string | null
    deletedAt?: DateTimeNullableWithAggregatesFilter<"Identifier"> | Date | string | null
    mfaFailedAttempts?: IntWithAggregatesFilter<"Identifier"> | number
    mfaLastFailedAt?: DateTimeNullableWithAggregatesFilter<"Identifier"> | Date | string | null
    mfaLockedUntil?: DateTimeNullableWithAggregatesFilter<"Identifier"> | Date | string | null
    lastLoginAt?: DateTimeNullableWithAggregatesFilter<"Identifier"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Identifier"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Identifier"> | Date | string
  }

  export type SignupRiskEvaluationWhereInput = {
    AND?: SignupRiskEvaluationWhereInput | SignupRiskEvaluationWhereInput[]
    OR?: SignupRiskEvaluationWhereInput[]
    NOT?: SignupRiskEvaluationWhereInput | SignupRiskEvaluationWhereInput[]
    id?: UuidFilter<"SignupRiskEvaluation"> | string
    userId?: UuidNullableFilter<"SignupRiskEvaluation"> | string | null
    emailNormalized?: StringNullableFilter<"SignupRiskEvaluation"> | string | null
    flowIntent?: EnumAuthFlowIntentFilter<"SignupRiskEvaluation"> | $Enums.AuthFlowIntent
    edgeRequestId?: StringFilter<"SignupRiskEvaluation"> | string
    wafBotScore?: IntNullableFilter<"SignupRiskEvaluation"> | number | null
    wafBotSignals?: StringNullableListFilter<"SignupRiskEvaluation">
    wafIpReputation?: StringNullableFilter<"SignupRiskEvaluation"> | string | null
    wafSecurityAction?: EnumWafSecurityActionFilter<"SignupRiskEvaluation"> | $Enums.WafSecurityAction
    wafChallengeType?: EnumWafChallengeTypeNullableFilter<"SignupRiskEvaluation"> | $Enums.WafChallengeType | null
    wafChallengeStatus?: EnumWafChallengeStatusFilter<"SignupRiskEvaluation"> | $Enums.WafChallengeStatus
    wafRateLimitTriggered?: BoolFilter<"SignupRiskEvaluation"> | boolean
    nginxRequestId?: StringFilter<"SignupRiskEvaluation"> | string
    clientIp?: StringFilter<"SignupRiskEvaluation"> | string
    peerIp?: StringFilter<"SignupRiskEvaluation"> | string
    requestMethod?: StringFilter<"SignupRiskEvaluation"> | string
    requestUri?: StringFilter<"SignupRiskEvaluation"> | string
    connectionConcurrency?: IntNullableFilter<"SignupRiskEvaluation"> | number | null
    connectionLimitStatus?: EnumNginxLimitStatusFilter<"SignupRiskEvaluation"> | $Enums.NginxLimitStatus
    localRateLimitOutcome?: EnumNginxLimitStatusFilter<"SignupRiskEvaluation"> | $Enums.NginxLimitStatus
    gatewayRequestId?: StringFilter<"SignupRiskEvaluation"> | string
    gatewayRateLimitStatus?: EnumGatewayDecisionStatusFilter<"SignupRiskEvaluation"> | $Enums.GatewayDecisionStatus
    gatewayPolicyStatus?: EnumGatewayPolicyStatusFilter<"SignupRiskEvaluation"> | $Enums.GatewayPolicyStatus
    upstreamService?: StringFilter<"SignupRiskEvaluation"> | string
    deviceFingerprintHash?: StringFilter<"SignupRiskEvaluation"> | string
    userAgent?: StringFilter<"SignupRiskEvaluation"> | string
    coarseLocation?: StringNullableFilter<"SignupRiskEvaluation"> | string | null
    isDisposableEmail?: BoolFilter<"SignupRiskEvaluation"> | boolean
    isRateOrSubnetSurge?: BoolFilter<"SignupRiskEvaluation"> | boolean
    totalRiskScore?: IntFilter<"SignupRiskEvaluation"> | number
    decision?: EnumRiskDecisionFilter<"SignupRiskEvaluation"> | $Enums.RiskDecision
    riskOtpChallengeId?: UuidNullableFilter<"SignupRiskEvaluation"> | string | null
    riskOtpPassed?: BoolNullableFilter<"SignupRiskEvaluation"> | boolean | null
    createdAt?: DateTimeFilter<"SignupRiskEvaluation"> | Date | string
    user?: XOR<IdentifierNullableRelationFilter, IdentifierWhereInput> | null
    riskOtpChallenge?: XOR<OtpChallengeNullableRelationFilter, OtpChallengeWhereInput> | null
    oauthPkceStates?: OauthPkceStateListRelationFilter
  }

  export type SignupRiskEvaluationOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    emailNormalized?: SortOrderInput | SortOrder
    flowIntent?: SortOrder
    edgeRequestId?: SortOrder
    wafBotScore?: SortOrderInput | SortOrder
    wafBotSignals?: SortOrder
    wafIpReputation?: SortOrderInput | SortOrder
    wafSecurityAction?: SortOrder
    wafChallengeType?: SortOrderInput | SortOrder
    wafChallengeStatus?: SortOrder
    wafRateLimitTriggered?: SortOrder
    nginxRequestId?: SortOrder
    clientIp?: SortOrder
    peerIp?: SortOrder
    requestMethod?: SortOrder
    requestUri?: SortOrder
    connectionConcurrency?: SortOrderInput | SortOrder
    connectionLimitStatus?: SortOrder
    localRateLimitOutcome?: SortOrder
    gatewayRequestId?: SortOrder
    gatewayRateLimitStatus?: SortOrder
    gatewayPolicyStatus?: SortOrder
    upstreamService?: SortOrder
    deviceFingerprintHash?: SortOrder
    userAgent?: SortOrder
    coarseLocation?: SortOrderInput | SortOrder
    isDisposableEmail?: SortOrder
    isRateOrSubnetSurge?: SortOrder
    totalRiskScore?: SortOrder
    decision?: SortOrder
    riskOtpChallengeId?: SortOrderInput | SortOrder
    riskOtpPassed?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    user?: IdentifierOrderByWithRelationInput
    riskOtpChallenge?: OtpChallengeOrderByWithRelationInput
    oauthPkceStates?: OauthPkceStateOrderByRelationAggregateInput
  }

  export type SignupRiskEvaluationWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: SignupRiskEvaluationWhereInput | SignupRiskEvaluationWhereInput[]
    OR?: SignupRiskEvaluationWhereInput[]
    NOT?: SignupRiskEvaluationWhereInput | SignupRiskEvaluationWhereInput[]
    userId?: UuidNullableFilter<"SignupRiskEvaluation"> | string | null
    emailNormalized?: StringNullableFilter<"SignupRiskEvaluation"> | string | null
    flowIntent?: EnumAuthFlowIntentFilter<"SignupRiskEvaluation"> | $Enums.AuthFlowIntent
    edgeRequestId?: StringFilter<"SignupRiskEvaluation"> | string
    wafBotScore?: IntNullableFilter<"SignupRiskEvaluation"> | number | null
    wafBotSignals?: StringNullableListFilter<"SignupRiskEvaluation">
    wafIpReputation?: StringNullableFilter<"SignupRiskEvaluation"> | string | null
    wafSecurityAction?: EnumWafSecurityActionFilter<"SignupRiskEvaluation"> | $Enums.WafSecurityAction
    wafChallengeType?: EnumWafChallengeTypeNullableFilter<"SignupRiskEvaluation"> | $Enums.WafChallengeType | null
    wafChallengeStatus?: EnumWafChallengeStatusFilter<"SignupRiskEvaluation"> | $Enums.WafChallengeStatus
    wafRateLimitTriggered?: BoolFilter<"SignupRiskEvaluation"> | boolean
    nginxRequestId?: StringFilter<"SignupRiskEvaluation"> | string
    clientIp?: StringFilter<"SignupRiskEvaluation"> | string
    peerIp?: StringFilter<"SignupRiskEvaluation"> | string
    requestMethod?: StringFilter<"SignupRiskEvaluation"> | string
    requestUri?: StringFilter<"SignupRiskEvaluation"> | string
    connectionConcurrency?: IntNullableFilter<"SignupRiskEvaluation"> | number | null
    connectionLimitStatus?: EnumNginxLimitStatusFilter<"SignupRiskEvaluation"> | $Enums.NginxLimitStatus
    localRateLimitOutcome?: EnumNginxLimitStatusFilter<"SignupRiskEvaluation"> | $Enums.NginxLimitStatus
    gatewayRequestId?: StringFilter<"SignupRiskEvaluation"> | string
    gatewayRateLimitStatus?: EnumGatewayDecisionStatusFilter<"SignupRiskEvaluation"> | $Enums.GatewayDecisionStatus
    gatewayPolicyStatus?: EnumGatewayPolicyStatusFilter<"SignupRiskEvaluation"> | $Enums.GatewayPolicyStatus
    upstreamService?: StringFilter<"SignupRiskEvaluation"> | string
    deviceFingerprintHash?: StringFilter<"SignupRiskEvaluation"> | string
    userAgent?: StringFilter<"SignupRiskEvaluation"> | string
    coarseLocation?: StringNullableFilter<"SignupRiskEvaluation"> | string | null
    isDisposableEmail?: BoolFilter<"SignupRiskEvaluation"> | boolean
    isRateOrSubnetSurge?: BoolFilter<"SignupRiskEvaluation"> | boolean
    totalRiskScore?: IntFilter<"SignupRiskEvaluation"> | number
    decision?: EnumRiskDecisionFilter<"SignupRiskEvaluation"> | $Enums.RiskDecision
    riskOtpChallengeId?: UuidNullableFilter<"SignupRiskEvaluation"> | string | null
    riskOtpPassed?: BoolNullableFilter<"SignupRiskEvaluation"> | boolean | null
    createdAt?: DateTimeFilter<"SignupRiskEvaluation"> | Date | string
    user?: XOR<IdentifierNullableRelationFilter, IdentifierWhereInput> | null
    riskOtpChallenge?: XOR<OtpChallengeNullableRelationFilter, OtpChallengeWhereInput> | null
    oauthPkceStates?: OauthPkceStateListRelationFilter
  }, "id">

  export type SignupRiskEvaluationOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    emailNormalized?: SortOrderInput | SortOrder
    flowIntent?: SortOrder
    edgeRequestId?: SortOrder
    wafBotScore?: SortOrderInput | SortOrder
    wafBotSignals?: SortOrder
    wafIpReputation?: SortOrderInput | SortOrder
    wafSecurityAction?: SortOrder
    wafChallengeType?: SortOrderInput | SortOrder
    wafChallengeStatus?: SortOrder
    wafRateLimitTriggered?: SortOrder
    nginxRequestId?: SortOrder
    clientIp?: SortOrder
    peerIp?: SortOrder
    requestMethod?: SortOrder
    requestUri?: SortOrder
    connectionConcurrency?: SortOrderInput | SortOrder
    connectionLimitStatus?: SortOrder
    localRateLimitOutcome?: SortOrder
    gatewayRequestId?: SortOrder
    gatewayRateLimitStatus?: SortOrder
    gatewayPolicyStatus?: SortOrder
    upstreamService?: SortOrder
    deviceFingerprintHash?: SortOrder
    userAgent?: SortOrder
    coarseLocation?: SortOrderInput | SortOrder
    isDisposableEmail?: SortOrder
    isRateOrSubnetSurge?: SortOrder
    totalRiskScore?: SortOrder
    decision?: SortOrder
    riskOtpChallengeId?: SortOrderInput | SortOrder
    riskOtpPassed?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: SignupRiskEvaluationCountOrderByAggregateInput
    _avg?: SignupRiskEvaluationAvgOrderByAggregateInput
    _max?: SignupRiskEvaluationMaxOrderByAggregateInput
    _min?: SignupRiskEvaluationMinOrderByAggregateInput
    _sum?: SignupRiskEvaluationSumOrderByAggregateInput
  }

  export type SignupRiskEvaluationScalarWhereWithAggregatesInput = {
    AND?: SignupRiskEvaluationScalarWhereWithAggregatesInput | SignupRiskEvaluationScalarWhereWithAggregatesInput[]
    OR?: SignupRiskEvaluationScalarWhereWithAggregatesInput[]
    NOT?: SignupRiskEvaluationScalarWhereWithAggregatesInput | SignupRiskEvaluationScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"SignupRiskEvaluation"> | string
    userId?: UuidNullableWithAggregatesFilter<"SignupRiskEvaluation"> | string | null
    emailNormalized?: StringNullableWithAggregatesFilter<"SignupRiskEvaluation"> | string | null
    flowIntent?: EnumAuthFlowIntentWithAggregatesFilter<"SignupRiskEvaluation"> | $Enums.AuthFlowIntent
    edgeRequestId?: StringWithAggregatesFilter<"SignupRiskEvaluation"> | string
    wafBotScore?: IntNullableWithAggregatesFilter<"SignupRiskEvaluation"> | number | null
    wafBotSignals?: StringNullableListFilter<"SignupRiskEvaluation">
    wafIpReputation?: StringNullableWithAggregatesFilter<"SignupRiskEvaluation"> | string | null
    wafSecurityAction?: EnumWafSecurityActionWithAggregatesFilter<"SignupRiskEvaluation"> | $Enums.WafSecurityAction
    wafChallengeType?: EnumWafChallengeTypeNullableWithAggregatesFilter<"SignupRiskEvaluation"> | $Enums.WafChallengeType | null
    wafChallengeStatus?: EnumWafChallengeStatusWithAggregatesFilter<"SignupRiskEvaluation"> | $Enums.WafChallengeStatus
    wafRateLimitTriggered?: BoolWithAggregatesFilter<"SignupRiskEvaluation"> | boolean
    nginxRequestId?: StringWithAggregatesFilter<"SignupRiskEvaluation"> | string
    clientIp?: StringWithAggregatesFilter<"SignupRiskEvaluation"> | string
    peerIp?: StringWithAggregatesFilter<"SignupRiskEvaluation"> | string
    requestMethod?: StringWithAggregatesFilter<"SignupRiskEvaluation"> | string
    requestUri?: StringWithAggregatesFilter<"SignupRiskEvaluation"> | string
    connectionConcurrency?: IntNullableWithAggregatesFilter<"SignupRiskEvaluation"> | number | null
    connectionLimitStatus?: EnumNginxLimitStatusWithAggregatesFilter<"SignupRiskEvaluation"> | $Enums.NginxLimitStatus
    localRateLimitOutcome?: EnumNginxLimitStatusWithAggregatesFilter<"SignupRiskEvaluation"> | $Enums.NginxLimitStatus
    gatewayRequestId?: StringWithAggregatesFilter<"SignupRiskEvaluation"> | string
    gatewayRateLimitStatus?: EnumGatewayDecisionStatusWithAggregatesFilter<"SignupRiskEvaluation"> | $Enums.GatewayDecisionStatus
    gatewayPolicyStatus?: EnumGatewayPolicyStatusWithAggregatesFilter<"SignupRiskEvaluation"> | $Enums.GatewayPolicyStatus
    upstreamService?: StringWithAggregatesFilter<"SignupRiskEvaluation"> | string
    deviceFingerprintHash?: StringWithAggregatesFilter<"SignupRiskEvaluation"> | string
    userAgent?: StringWithAggregatesFilter<"SignupRiskEvaluation"> | string
    coarseLocation?: StringNullableWithAggregatesFilter<"SignupRiskEvaluation"> | string | null
    isDisposableEmail?: BoolWithAggregatesFilter<"SignupRiskEvaluation"> | boolean
    isRateOrSubnetSurge?: BoolWithAggregatesFilter<"SignupRiskEvaluation"> | boolean
    totalRiskScore?: IntWithAggregatesFilter<"SignupRiskEvaluation"> | number
    decision?: EnumRiskDecisionWithAggregatesFilter<"SignupRiskEvaluation"> | $Enums.RiskDecision
    riskOtpChallengeId?: UuidNullableWithAggregatesFilter<"SignupRiskEvaluation"> | string | null
    riskOtpPassed?: BoolNullableWithAggregatesFilter<"SignupRiskEvaluation"> | boolean | null
    createdAt?: DateTimeWithAggregatesFilter<"SignupRiskEvaluation"> | Date | string
  }

  export type OtpChallengeWhereInput = {
    AND?: OtpChallengeWhereInput | OtpChallengeWhereInput[]
    OR?: OtpChallengeWhereInput[]
    NOT?: OtpChallengeWhereInput | OtpChallengeWhereInput[]
    id?: UuidFilter<"OtpChallenge"> | string
    userId?: UuidNullableFilter<"OtpChallenge"> | string | null
    emailNormalized?: StringFilter<"OtpChallenge"> | string
    purpose?: EnumOtpPurposeFilter<"OtpChallenge"> | $Enums.OtpPurpose
    originatingFlow?: EnumOtpOriginatingFlowFilter<"OtpChallenge"> | $Enums.OtpOriginatingFlow
    originatingFlowIntent?: EnumAuthFlowIntentFilter<"OtpChallenge"> | $Enums.AuthFlowIntent
    otpHash?: StringFilter<"OtpChallenge"> | string
    attempts?: IntFilter<"OtpChallenge"> | number
    maxAttempts?: IntFilter<"OtpChallenge"> | number
    isLocked?: BoolFilter<"OtpChallenge"> | boolean
    pendingOauthProvider?: EnumOauthProviderNullableFilter<"OtpChallenge"> | $Enums.OauthProvider | null
    pendingOauthSub?: StringNullableFilter<"OtpChallenge"> | string | null
    pendingOauthName?: StringNullableFilter<"OtpChallenge"> | string | null
    requestIp?: StringFilter<"OtpChallenge"> | string
    deviceFingerprintHash?: StringFilter<"OtpChallenge"> | string
    expiresAt?: DateTimeFilter<"OtpChallenge"> | Date | string
    usedAt?: DateTimeNullableFilter<"OtpChallenge"> | Date | string | null
    revokedAt?: DateTimeNullableFilter<"OtpChallenge"> | Date | string | null
    createdAt?: DateTimeFilter<"OtpChallenge"> | Date | string
    user?: XOR<IdentifierNullableRelationFilter, IdentifierWhereInput> | null
    riskEvaluations?: SignupRiskEvaluationListRelationFilter
    passwordResetToken?: XOR<PasswordResetTokenNullableRelationFilter, PasswordResetTokenWhereInput> | null
  }

  export type OtpChallengeOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    emailNormalized?: SortOrder
    purpose?: SortOrder
    originatingFlow?: SortOrder
    originatingFlowIntent?: SortOrder
    otpHash?: SortOrder
    attempts?: SortOrder
    maxAttempts?: SortOrder
    isLocked?: SortOrder
    pendingOauthProvider?: SortOrderInput | SortOrder
    pendingOauthSub?: SortOrderInput | SortOrder
    pendingOauthName?: SortOrderInput | SortOrder
    requestIp?: SortOrder
    deviceFingerprintHash?: SortOrder
    expiresAt?: SortOrder
    usedAt?: SortOrderInput | SortOrder
    revokedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    user?: IdentifierOrderByWithRelationInput
    riskEvaluations?: SignupRiskEvaluationOrderByRelationAggregateInput
    passwordResetToken?: PasswordResetTokenOrderByWithRelationInput
  }

  export type OtpChallengeWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: OtpChallengeWhereInput | OtpChallengeWhereInput[]
    OR?: OtpChallengeWhereInput[]
    NOT?: OtpChallengeWhereInput | OtpChallengeWhereInput[]
    userId?: UuidNullableFilter<"OtpChallenge"> | string | null
    emailNormalized?: StringFilter<"OtpChallenge"> | string
    purpose?: EnumOtpPurposeFilter<"OtpChallenge"> | $Enums.OtpPurpose
    originatingFlow?: EnumOtpOriginatingFlowFilter<"OtpChallenge"> | $Enums.OtpOriginatingFlow
    originatingFlowIntent?: EnumAuthFlowIntentFilter<"OtpChallenge"> | $Enums.AuthFlowIntent
    otpHash?: StringFilter<"OtpChallenge"> | string
    attempts?: IntFilter<"OtpChallenge"> | number
    maxAttempts?: IntFilter<"OtpChallenge"> | number
    isLocked?: BoolFilter<"OtpChallenge"> | boolean
    pendingOauthProvider?: EnumOauthProviderNullableFilter<"OtpChallenge"> | $Enums.OauthProvider | null
    pendingOauthSub?: StringNullableFilter<"OtpChallenge"> | string | null
    pendingOauthName?: StringNullableFilter<"OtpChallenge"> | string | null
    requestIp?: StringFilter<"OtpChallenge"> | string
    deviceFingerprintHash?: StringFilter<"OtpChallenge"> | string
    expiresAt?: DateTimeFilter<"OtpChallenge"> | Date | string
    usedAt?: DateTimeNullableFilter<"OtpChallenge"> | Date | string | null
    revokedAt?: DateTimeNullableFilter<"OtpChallenge"> | Date | string | null
    createdAt?: DateTimeFilter<"OtpChallenge"> | Date | string
    user?: XOR<IdentifierNullableRelationFilter, IdentifierWhereInput> | null
    riskEvaluations?: SignupRiskEvaluationListRelationFilter
    passwordResetToken?: XOR<PasswordResetTokenNullableRelationFilter, PasswordResetTokenWhereInput> | null
  }, "id">

  export type OtpChallengeOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    emailNormalized?: SortOrder
    purpose?: SortOrder
    originatingFlow?: SortOrder
    originatingFlowIntent?: SortOrder
    otpHash?: SortOrder
    attempts?: SortOrder
    maxAttempts?: SortOrder
    isLocked?: SortOrder
    pendingOauthProvider?: SortOrderInput | SortOrder
    pendingOauthSub?: SortOrderInput | SortOrder
    pendingOauthName?: SortOrderInput | SortOrder
    requestIp?: SortOrder
    deviceFingerprintHash?: SortOrder
    expiresAt?: SortOrder
    usedAt?: SortOrderInput | SortOrder
    revokedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: OtpChallengeCountOrderByAggregateInput
    _avg?: OtpChallengeAvgOrderByAggregateInput
    _max?: OtpChallengeMaxOrderByAggregateInput
    _min?: OtpChallengeMinOrderByAggregateInput
    _sum?: OtpChallengeSumOrderByAggregateInput
  }

  export type OtpChallengeScalarWhereWithAggregatesInput = {
    AND?: OtpChallengeScalarWhereWithAggregatesInput | OtpChallengeScalarWhereWithAggregatesInput[]
    OR?: OtpChallengeScalarWhereWithAggregatesInput[]
    NOT?: OtpChallengeScalarWhereWithAggregatesInput | OtpChallengeScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"OtpChallenge"> | string
    userId?: UuidNullableWithAggregatesFilter<"OtpChallenge"> | string | null
    emailNormalized?: StringWithAggregatesFilter<"OtpChallenge"> | string
    purpose?: EnumOtpPurposeWithAggregatesFilter<"OtpChallenge"> | $Enums.OtpPurpose
    originatingFlow?: EnumOtpOriginatingFlowWithAggregatesFilter<"OtpChallenge"> | $Enums.OtpOriginatingFlow
    originatingFlowIntent?: EnumAuthFlowIntentWithAggregatesFilter<"OtpChallenge"> | $Enums.AuthFlowIntent
    otpHash?: StringWithAggregatesFilter<"OtpChallenge"> | string
    attempts?: IntWithAggregatesFilter<"OtpChallenge"> | number
    maxAttempts?: IntWithAggregatesFilter<"OtpChallenge"> | number
    isLocked?: BoolWithAggregatesFilter<"OtpChallenge"> | boolean
    pendingOauthProvider?: EnumOauthProviderNullableWithAggregatesFilter<"OtpChallenge"> | $Enums.OauthProvider | null
    pendingOauthSub?: StringNullableWithAggregatesFilter<"OtpChallenge"> | string | null
    pendingOauthName?: StringNullableWithAggregatesFilter<"OtpChallenge"> | string | null
    requestIp?: StringWithAggregatesFilter<"OtpChallenge"> | string
    deviceFingerprintHash?: StringWithAggregatesFilter<"OtpChallenge"> | string
    expiresAt?: DateTimeWithAggregatesFilter<"OtpChallenge"> | Date | string
    usedAt?: DateTimeNullableWithAggregatesFilter<"OtpChallenge"> | Date | string | null
    revokedAt?: DateTimeNullableWithAggregatesFilter<"OtpChallenge"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"OtpChallenge"> | Date | string
  }

  export type PasswordResetTokenWhereInput = {
    AND?: PasswordResetTokenWhereInput | PasswordResetTokenWhereInput[]
    OR?: PasswordResetTokenWhereInput[]
    NOT?: PasswordResetTokenWhereInput | PasswordResetTokenWhereInput[]
    id?: UuidFilter<"PasswordResetToken"> | string
    userId?: UuidFilter<"PasswordResetToken"> | string
    otpChallengeId?: UuidFilter<"PasswordResetToken"> | string
    tokenHash?: StringFilter<"PasswordResetToken"> | string
    expiresAt?: DateTimeFilter<"PasswordResetToken"> | Date | string
    usedAt?: DateTimeNullableFilter<"PasswordResetToken"> | Date | string | null
    revokedAt?: DateTimeNullableFilter<"PasswordResetToken"> | Date | string | null
    createdAt?: DateTimeFilter<"PasswordResetToken"> | Date | string
    user?: XOR<IdentifierRelationFilter, IdentifierWhereInput>
    otpChallenge?: XOR<OtpChallengeRelationFilter, OtpChallengeWhereInput>
  }

  export type PasswordResetTokenOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    otpChallengeId?: SortOrder
    tokenHash?: SortOrder
    expiresAt?: SortOrder
    usedAt?: SortOrderInput | SortOrder
    revokedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    user?: IdentifierOrderByWithRelationInput
    otpChallenge?: OtpChallengeOrderByWithRelationInput
  }

  export type PasswordResetTokenWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    otpChallengeId?: string
    tokenHash?: string
    AND?: PasswordResetTokenWhereInput | PasswordResetTokenWhereInput[]
    OR?: PasswordResetTokenWhereInput[]
    NOT?: PasswordResetTokenWhereInput | PasswordResetTokenWhereInput[]
    userId?: UuidFilter<"PasswordResetToken"> | string
    expiresAt?: DateTimeFilter<"PasswordResetToken"> | Date | string
    usedAt?: DateTimeNullableFilter<"PasswordResetToken"> | Date | string | null
    revokedAt?: DateTimeNullableFilter<"PasswordResetToken"> | Date | string | null
    createdAt?: DateTimeFilter<"PasswordResetToken"> | Date | string
    user?: XOR<IdentifierRelationFilter, IdentifierWhereInput>
    otpChallenge?: XOR<OtpChallengeRelationFilter, OtpChallengeWhereInput>
  }, "id" | "otpChallengeId" | "tokenHash">

  export type PasswordResetTokenOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    otpChallengeId?: SortOrder
    tokenHash?: SortOrder
    expiresAt?: SortOrder
    usedAt?: SortOrderInput | SortOrder
    revokedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: PasswordResetTokenCountOrderByAggregateInput
    _max?: PasswordResetTokenMaxOrderByAggregateInput
    _min?: PasswordResetTokenMinOrderByAggregateInput
  }

  export type PasswordResetTokenScalarWhereWithAggregatesInput = {
    AND?: PasswordResetTokenScalarWhereWithAggregatesInput | PasswordResetTokenScalarWhereWithAggregatesInput[]
    OR?: PasswordResetTokenScalarWhereWithAggregatesInput[]
    NOT?: PasswordResetTokenScalarWhereWithAggregatesInput | PasswordResetTokenScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"PasswordResetToken"> | string
    userId?: UuidWithAggregatesFilter<"PasswordResetToken"> | string
    otpChallengeId?: UuidWithAggregatesFilter<"PasswordResetToken"> | string
    tokenHash?: StringWithAggregatesFilter<"PasswordResetToken"> | string
    expiresAt?: DateTimeWithAggregatesFilter<"PasswordResetToken"> | Date | string
    usedAt?: DateTimeNullableWithAggregatesFilter<"PasswordResetToken"> | Date | string | null
    revokedAt?: DateTimeNullableWithAggregatesFilter<"PasswordResetToken"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"PasswordResetToken"> | Date | string
  }

  export type TrustedDeviceWhereInput = {
    AND?: TrustedDeviceWhereInput | TrustedDeviceWhereInput[]
    OR?: TrustedDeviceWhereInput[]
    NOT?: TrustedDeviceWhereInput | TrustedDeviceWhereInput[]
    id?: UuidFilter<"TrustedDevice"> | string
    userId?: UuidFilter<"TrustedDevice"> | string
    deviceFingerprintHash?: StringFilter<"TrustedDevice"> | string
    browser?: StringNullableFilter<"TrustedDevice"> | string | null
    os?: StringNullableFilter<"TrustedDevice"> | string | null
    userAgent?: StringFilter<"TrustedDevice"> | string
    lastIp?: StringFilter<"TrustedDevice"> | string
    coarseLocation?: StringNullableFilter<"TrustedDevice"> | string | null
    isInitialSignupDevice?: BoolFilter<"TrustedDevice"> | boolean
    isRevoked?: BoolFilter<"TrustedDevice"> | boolean
    lastSeenAt?: DateTimeFilter<"TrustedDevice"> | Date | string
    trustedUntil?: DateTimeFilter<"TrustedDevice"> | Date | string
    createdAt?: DateTimeFilter<"TrustedDevice"> | Date | string
    user?: XOR<IdentifierRelationFilter, IdentifierWhereInput>
    sessions?: UserSessionListRelationFilter
  }

  export type TrustedDeviceOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    deviceFingerprintHash?: SortOrder
    browser?: SortOrderInput | SortOrder
    os?: SortOrderInput | SortOrder
    userAgent?: SortOrder
    lastIp?: SortOrder
    coarseLocation?: SortOrderInput | SortOrder
    isInitialSignupDevice?: SortOrder
    isRevoked?: SortOrder
    lastSeenAt?: SortOrder
    trustedUntil?: SortOrder
    createdAt?: SortOrder
    user?: IdentifierOrderByWithRelationInput
    sessions?: UserSessionOrderByRelationAggregateInput
  }

  export type TrustedDeviceWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    userId_deviceFingerprintHash?: TrustedDeviceUserIdDeviceFingerprintHashCompoundUniqueInput
    AND?: TrustedDeviceWhereInput | TrustedDeviceWhereInput[]
    OR?: TrustedDeviceWhereInput[]
    NOT?: TrustedDeviceWhereInput | TrustedDeviceWhereInput[]
    userId?: UuidFilter<"TrustedDevice"> | string
    deviceFingerprintHash?: StringFilter<"TrustedDevice"> | string
    browser?: StringNullableFilter<"TrustedDevice"> | string | null
    os?: StringNullableFilter<"TrustedDevice"> | string | null
    userAgent?: StringFilter<"TrustedDevice"> | string
    lastIp?: StringFilter<"TrustedDevice"> | string
    coarseLocation?: StringNullableFilter<"TrustedDevice"> | string | null
    isInitialSignupDevice?: BoolFilter<"TrustedDevice"> | boolean
    isRevoked?: BoolFilter<"TrustedDevice"> | boolean
    lastSeenAt?: DateTimeFilter<"TrustedDevice"> | Date | string
    trustedUntil?: DateTimeFilter<"TrustedDevice"> | Date | string
    createdAt?: DateTimeFilter<"TrustedDevice"> | Date | string
    user?: XOR<IdentifierRelationFilter, IdentifierWhereInput>
    sessions?: UserSessionListRelationFilter
  }, "id" | "userId_deviceFingerprintHash">

  export type TrustedDeviceOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    deviceFingerprintHash?: SortOrder
    browser?: SortOrderInput | SortOrder
    os?: SortOrderInput | SortOrder
    userAgent?: SortOrder
    lastIp?: SortOrder
    coarseLocation?: SortOrderInput | SortOrder
    isInitialSignupDevice?: SortOrder
    isRevoked?: SortOrder
    lastSeenAt?: SortOrder
    trustedUntil?: SortOrder
    createdAt?: SortOrder
    _count?: TrustedDeviceCountOrderByAggregateInput
    _max?: TrustedDeviceMaxOrderByAggregateInput
    _min?: TrustedDeviceMinOrderByAggregateInput
  }

  export type TrustedDeviceScalarWhereWithAggregatesInput = {
    AND?: TrustedDeviceScalarWhereWithAggregatesInput | TrustedDeviceScalarWhereWithAggregatesInput[]
    OR?: TrustedDeviceScalarWhereWithAggregatesInput[]
    NOT?: TrustedDeviceScalarWhereWithAggregatesInput | TrustedDeviceScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"TrustedDevice"> | string
    userId?: UuidWithAggregatesFilter<"TrustedDevice"> | string
    deviceFingerprintHash?: StringWithAggregatesFilter<"TrustedDevice"> | string
    browser?: StringNullableWithAggregatesFilter<"TrustedDevice"> | string | null
    os?: StringNullableWithAggregatesFilter<"TrustedDevice"> | string | null
    userAgent?: StringWithAggregatesFilter<"TrustedDevice"> | string
    lastIp?: StringWithAggregatesFilter<"TrustedDevice"> | string
    coarseLocation?: StringNullableWithAggregatesFilter<"TrustedDevice"> | string | null
    isInitialSignupDevice?: BoolWithAggregatesFilter<"TrustedDevice"> | boolean
    isRevoked?: BoolWithAggregatesFilter<"TrustedDevice"> | boolean
    lastSeenAt?: DateTimeWithAggregatesFilter<"TrustedDevice"> | Date | string
    trustedUntil?: DateTimeWithAggregatesFilter<"TrustedDevice"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"TrustedDevice"> | Date | string
  }

  export type UserSessionWhereInput = {
    AND?: UserSessionWhereInput | UserSessionWhereInput[]
    OR?: UserSessionWhereInput[]
    NOT?: UserSessionWhereInput | UserSessionWhereInput[]
    id?: UuidFilter<"UserSession"> | string
    userId?: UuidFilter<"UserSession"> | string
    trustedDeviceId?: UuidNullableFilter<"UserSession"> | string | null
    familyId?: UuidFilter<"UserSession"> | string
    clientIp?: StringFilter<"UserSession"> | string
    deviceFingerprintHash?: StringFilter<"UserSession"> | string
    isActive?: BoolFilter<"UserSession"> | boolean
    revokedAt?: DateTimeNullableFilter<"UserSession"> | Date | string | null
    revokeReason?: EnumSessionRevokeReasonNullableFilter<"UserSession"> | $Enums.SessionRevokeReason | null
    lastActiveAt?: DateTimeFilter<"UserSession"> | Date | string
    expiresAt?: DateTimeFilter<"UserSession"> | Date | string
    createdAt?: DateTimeFilter<"UserSession"> | Date | string
    user?: XOR<IdentifierRelationFilter, IdentifierWhereInput>
    trustedDevice?: XOR<TrustedDeviceNullableRelationFilter, TrustedDeviceWhereInput> | null
    refreshTokens?: RefreshTokenListRelationFilter
  }

  export type UserSessionOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    trustedDeviceId?: SortOrderInput | SortOrder
    familyId?: SortOrder
    clientIp?: SortOrder
    deviceFingerprintHash?: SortOrder
    isActive?: SortOrder
    revokedAt?: SortOrderInput | SortOrder
    revokeReason?: SortOrderInput | SortOrder
    lastActiveAt?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    user?: IdentifierOrderByWithRelationInput
    trustedDevice?: TrustedDeviceOrderByWithRelationInput
    refreshTokens?: RefreshTokenOrderByRelationAggregateInput
  }

  export type UserSessionWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    familyId?: string
    AND?: UserSessionWhereInput | UserSessionWhereInput[]
    OR?: UserSessionWhereInput[]
    NOT?: UserSessionWhereInput | UserSessionWhereInput[]
    userId?: UuidFilter<"UserSession"> | string
    trustedDeviceId?: UuidNullableFilter<"UserSession"> | string | null
    clientIp?: StringFilter<"UserSession"> | string
    deviceFingerprintHash?: StringFilter<"UserSession"> | string
    isActive?: BoolFilter<"UserSession"> | boolean
    revokedAt?: DateTimeNullableFilter<"UserSession"> | Date | string | null
    revokeReason?: EnumSessionRevokeReasonNullableFilter<"UserSession"> | $Enums.SessionRevokeReason | null
    lastActiveAt?: DateTimeFilter<"UserSession"> | Date | string
    expiresAt?: DateTimeFilter<"UserSession"> | Date | string
    createdAt?: DateTimeFilter<"UserSession"> | Date | string
    user?: XOR<IdentifierRelationFilter, IdentifierWhereInput>
    trustedDevice?: XOR<TrustedDeviceNullableRelationFilter, TrustedDeviceWhereInput> | null
    refreshTokens?: RefreshTokenListRelationFilter
  }, "id" | "familyId">

  export type UserSessionOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    trustedDeviceId?: SortOrderInput | SortOrder
    familyId?: SortOrder
    clientIp?: SortOrder
    deviceFingerprintHash?: SortOrder
    isActive?: SortOrder
    revokedAt?: SortOrderInput | SortOrder
    revokeReason?: SortOrderInput | SortOrder
    lastActiveAt?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    _count?: UserSessionCountOrderByAggregateInput
    _max?: UserSessionMaxOrderByAggregateInput
    _min?: UserSessionMinOrderByAggregateInput
  }

  export type UserSessionScalarWhereWithAggregatesInput = {
    AND?: UserSessionScalarWhereWithAggregatesInput | UserSessionScalarWhereWithAggregatesInput[]
    OR?: UserSessionScalarWhereWithAggregatesInput[]
    NOT?: UserSessionScalarWhereWithAggregatesInput | UserSessionScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"UserSession"> | string
    userId?: UuidWithAggregatesFilter<"UserSession"> | string
    trustedDeviceId?: UuidNullableWithAggregatesFilter<"UserSession"> | string | null
    familyId?: UuidWithAggregatesFilter<"UserSession"> | string
    clientIp?: StringWithAggregatesFilter<"UserSession"> | string
    deviceFingerprintHash?: StringWithAggregatesFilter<"UserSession"> | string
    isActive?: BoolWithAggregatesFilter<"UserSession"> | boolean
    revokedAt?: DateTimeNullableWithAggregatesFilter<"UserSession"> | Date | string | null
    revokeReason?: EnumSessionRevokeReasonNullableWithAggregatesFilter<"UserSession"> | $Enums.SessionRevokeReason | null
    lastActiveAt?: DateTimeWithAggregatesFilter<"UserSession"> | Date | string
    expiresAt?: DateTimeWithAggregatesFilter<"UserSession"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"UserSession"> | Date | string
  }

  export type RefreshTokenWhereInput = {
    AND?: RefreshTokenWhereInput | RefreshTokenWhereInput[]
    OR?: RefreshTokenWhereInput[]
    NOT?: RefreshTokenWhereInput | RefreshTokenWhereInput[]
    id?: UuidFilter<"RefreshToken"> | string
    sessionId?: UuidFilter<"RefreshToken"> | string
    userId?: UuidFilter<"RefreshToken"> | string
    familyId?: UuidFilter<"RefreshToken"> | string
    tokenHash?: StringFilter<"RefreshToken"> | string
    parentTokenId?: UuidNullableFilter<"RefreshToken"> | string | null
    isRevoked?: BoolFilter<"RefreshToken"> | boolean
    usedAt?: DateTimeNullableFilter<"RefreshToken"> | Date | string | null
    revokedAt?: DateTimeNullableFilter<"RefreshToken"> | Date | string | null
    expiresAt?: DateTimeFilter<"RefreshToken"> | Date | string
    createdAt?: DateTimeFilter<"RefreshToken"> | Date | string
    session?: XOR<UserSessionRelationFilter, UserSessionWhereInput>
    user?: XOR<IdentifierRelationFilter, IdentifierWhereInput>
    parent?: XOR<RefreshTokenNullableRelationFilter, RefreshTokenWhereInput> | null
    children?: RefreshTokenListRelationFilter
  }

  export type RefreshTokenOrderByWithRelationInput = {
    id?: SortOrder
    sessionId?: SortOrder
    userId?: SortOrder
    familyId?: SortOrder
    tokenHash?: SortOrder
    parentTokenId?: SortOrderInput | SortOrder
    isRevoked?: SortOrder
    usedAt?: SortOrderInput | SortOrder
    revokedAt?: SortOrderInput | SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    session?: UserSessionOrderByWithRelationInput
    user?: IdentifierOrderByWithRelationInput
    parent?: RefreshTokenOrderByWithRelationInput
    children?: RefreshTokenOrderByRelationAggregateInput
  }

  export type RefreshTokenWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    tokenHash?: string
    AND?: RefreshTokenWhereInput | RefreshTokenWhereInput[]
    OR?: RefreshTokenWhereInput[]
    NOT?: RefreshTokenWhereInput | RefreshTokenWhereInput[]
    sessionId?: UuidFilter<"RefreshToken"> | string
    userId?: UuidFilter<"RefreshToken"> | string
    familyId?: UuidFilter<"RefreshToken"> | string
    parentTokenId?: UuidNullableFilter<"RefreshToken"> | string | null
    isRevoked?: BoolFilter<"RefreshToken"> | boolean
    usedAt?: DateTimeNullableFilter<"RefreshToken"> | Date | string | null
    revokedAt?: DateTimeNullableFilter<"RefreshToken"> | Date | string | null
    expiresAt?: DateTimeFilter<"RefreshToken"> | Date | string
    createdAt?: DateTimeFilter<"RefreshToken"> | Date | string
    session?: XOR<UserSessionRelationFilter, UserSessionWhereInput>
    user?: XOR<IdentifierRelationFilter, IdentifierWhereInput>
    parent?: XOR<RefreshTokenNullableRelationFilter, RefreshTokenWhereInput> | null
    children?: RefreshTokenListRelationFilter
  }, "id" | "tokenHash">

  export type RefreshTokenOrderByWithAggregationInput = {
    id?: SortOrder
    sessionId?: SortOrder
    userId?: SortOrder
    familyId?: SortOrder
    tokenHash?: SortOrder
    parentTokenId?: SortOrderInput | SortOrder
    isRevoked?: SortOrder
    usedAt?: SortOrderInput | SortOrder
    revokedAt?: SortOrderInput | SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
    _count?: RefreshTokenCountOrderByAggregateInput
    _max?: RefreshTokenMaxOrderByAggregateInput
    _min?: RefreshTokenMinOrderByAggregateInput
  }

  export type RefreshTokenScalarWhereWithAggregatesInput = {
    AND?: RefreshTokenScalarWhereWithAggregatesInput | RefreshTokenScalarWhereWithAggregatesInput[]
    OR?: RefreshTokenScalarWhereWithAggregatesInput[]
    NOT?: RefreshTokenScalarWhereWithAggregatesInput | RefreshTokenScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"RefreshToken"> | string
    sessionId?: UuidWithAggregatesFilter<"RefreshToken"> | string
    userId?: UuidWithAggregatesFilter<"RefreshToken"> | string
    familyId?: UuidWithAggregatesFilter<"RefreshToken"> | string
    tokenHash?: StringWithAggregatesFilter<"RefreshToken"> | string
    parentTokenId?: UuidNullableWithAggregatesFilter<"RefreshToken"> | string | null
    isRevoked?: BoolWithAggregatesFilter<"RefreshToken"> | boolean
    usedAt?: DateTimeNullableWithAggregatesFilter<"RefreshToken"> | Date | string | null
    revokedAt?: DateTimeNullableWithAggregatesFilter<"RefreshToken"> | Date | string | null
    expiresAt?: DateTimeWithAggregatesFilter<"RefreshToken"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"RefreshToken"> | Date | string
  }

  export type OauthPkceStateWhereInput = {
    AND?: OauthPkceStateWhereInput | OauthPkceStateWhereInput[]
    OR?: OauthPkceStateWhereInput[]
    NOT?: OauthPkceStateWhereInput | OauthPkceStateWhereInput[]
    id?: UuidFilter<"OauthPkceState"> | string
    stateHash?: StringFilter<"OauthPkceState"> | string
    codeVerifierEncrypted?: StringFilter<"OauthPkceState"> | string
    codeChallenge?: StringFilter<"OauthPkceState"> | string
    codeChallengeMethod?: StringFilter<"OauthPkceState"> | string
    flowIntent?: EnumAuthFlowIntentFilter<"OauthPkceState"> | $Enums.AuthFlowIntent
    wasRiskChecked?: BoolFilter<"OauthPkceState"> | boolean
    riskEvaluationId?: UuidNullableFilter<"OauthPkceState"> | string | null
    redirectUri?: StringFilter<"OauthPkceState"> | string
    clientIp?: StringFilter<"OauthPkceState"> | string
    deviceFingerprintHash?: StringFilter<"OauthPkceState"> | string
    userAgent?: StringFilter<"OauthPkceState"> | string
    expiresAt?: DateTimeFilter<"OauthPkceState"> | Date | string
    consumedAt?: DateTimeNullableFilter<"OauthPkceState"> | Date | string | null
    createdAt?: DateTimeFilter<"OauthPkceState"> | Date | string
    riskEvaluation?: XOR<SignupRiskEvaluationNullableRelationFilter, SignupRiskEvaluationWhereInput> | null
  }

  export type OauthPkceStateOrderByWithRelationInput = {
    id?: SortOrder
    stateHash?: SortOrder
    codeVerifierEncrypted?: SortOrder
    codeChallenge?: SortOrder
    codeChallengeMethod?: SortOrder
    flowIntent?: SortOrder
    wasRiskChecked?: SortOrder
    riskEvaluationId?: SortOrderInput | SortOrder
    redirectUri?: SortOrder
    clientIp?: SortOrder
    deviceFingerprintHash?: SortOrder
    userAgent?: SortOrder
    expiresAt?: SortOrder
    consumedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    riskEvaluation?: SignupRiskEvaluationOrderByWithRelationInput
  }

  export type OauthPkceStateWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    stateHash?: string
    AND?: OauthPkceStateWhereInput | OauthPkceStateWhereInput[]
    OR?: OauthPkceStateWhereInput[]
    NOT?: OauthPkceStateWhereInput | OauthPkceStateWhereInput[]
    codeVerifierEncrypted?: StringFilter<"OauthPkceState"> | string
    codeChallenge?: StringFilter<"OauthPkceState"> | string
    codeChallengeMethod?: StringFilter<"OauthPkceState"> | string
    flowIntent?: EnumAuthFlowIntentFilter<"OauthPkceState"> | $Enums.AuthFlowIntent
    wasRiskChecked?: BoolFilter<"OauthPkceState"> | boolean
    riskEvaluationId?: UuidNullableFilter<"OauthPkceState"> | string | null
    redirectUri?: StringFilter<"OauthPkceState"> | string
    clientIp?: StringFilter<"OauthPkceState"> | string
    deviceFingerprintHash?: StringFilter<"OauthPkceState"> | string
    userAgent?: StringFilter<"OauthPkceState"> | string
    expiresAt?: DateTimeFilter<"OauthPkceState"> | Date | string
    consumedAt?: DateTimeNullableFilter<"OauthPkceState"> | Date | string | null
    createdAt?: DateTimeFilter<"OauthPkceState"> | Date | string
    riskEvaluation?: XOR<SignupRiskEvaluationNullableRelationFilter, SignupRiskEvaluationWhereInput> | null
  }, "id" | "stateHash">

  export type OauthPkceStateOrderByWithAggregationInput = {
    id?: SortOrder
    stateHash?: SortOrder
    codeVerifierEncrypted?: SortOrder
    codeChallenge?: SortOrder
    codeChallengeMethod?: SortOrder
    flowIntent?: SortOrder
    wasRiskChecked?: SortOrder
    riskEvaluationId?: SortOrderInput | SortOrder
    redirectUri?: SortOrder
    clientIp?: SortOrder
    deviceFingerprintHash?: SortOrder
    userAgent?: SortOrder
    expiresAt?: SortOrder
    consumedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: OauthPkceStateCountOrderByAggregateInput
    _max?: OauthPkceStateMaxOrderByAggregateInput
    _min?: OauthPkceStateMinOrderByAggregateInput
  }

  export type OauthPkceStateScalarWhereWithAggregatesInput = {
    AND?: OauthPkceStateScalarWhereWithAggregatesInput | OauthPkceStateScalarWhereWithAggregatesInput[]
    OR?: OauthPkceStateScalarWhereWithAggregatesInput[]
    NOT?: OauthPkceStateScalarWhereWithAggregatesInput | OauthPkceStateScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"OauthPkceState"> | string
    stateHash?: StringWithAggregatesFilter<"OauthPkceState"> | string
    codeVerifierEncrypted?: StringWithAggregatesFilter<"OauthPkceState"> | string
    codeChallenge?: StringWithAggregatesFilter<"OauthPkceState"> | string
    codeChallengeMethod?: StringWithAggregatesFilter<"OauthPkceState"> | string
    flowIntent?: EnumAuthFlowIntentWithAggregatesFilter<"OauthPkceState"> | $Enums.AuthFlowIntent
    wasRiskChecked?: BoolWithAggregatesFilter<"OauthPkceState"> | boolean
    riskEvaluationId?: UuidNullableWithAggregatesFilter<"OauthPkceState"> | string | null
    redirectUri?: StringWithAggregatesFilter<"OauthPkceState"> | string
    clientIp?: StringWithAggregatesFilter<"OauthPkceState"> | string
    deviceFingerprintHash?: StringWithAggregatesFilter<"OauthPkceState"> | string
    userAgent?: StringWithAggregatesFilter<"OauthPkceState"> | string
    expiresAt?: DateTimeWithAggregatesFilter<"OauthPkceState"> | Date | string
    consumedAt?: DateTimeNullableWithAggregatesFilter<"OauthPkceState"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"OauthPkceState"> | Date | string
  }

  export type OauthIdentityWhereInput = {
    AND?: OauthIdentityWhereInput | OauthIdentityWhereInput[]
    OR?: OauthIdentityWhereInput[]
    NOT?: OauthIdentityWhereInput | OauthIdentityWhereInput[]
    id?: UuidFilter<"OauthIdentity"> | string
    userId?: UuidFilter<"OauthIdentity"> | string
    provider?: EnumOauthProviderFilter<"OauthIdentity"> | $Enums.OauthProvider
    providerUserId?: StringFilter<"OauthIdentity"> | string
    googleSub?: StringNullableFilter<"OauthIdentity"> | string | null
    providerEmail?: StringFilter<"OauthIdentity"> | string
    providerEmailVerified?: BoolFilter<"OauthIdentity"> | boolean
    providerName?: StringNullableFilter<"OauthIdentity"> | string | null
    linkedVia?: EnumOauthLinkMethodFilter<"OauthIdentity"> | $Enums.OauthLinkMethod
    lastUsedAt?: DateTimeFilter<"OauthIdentity"> | Date | string
    createdAt?: DateTimeFilter<"OauthIdentity"> | Date | string
    updatedAt?: DateTimeFilter<"OauthIdentity"> | Date | string
    user?: XOR<IdentifierRelationFilter, IdentifierWhereInput>
  }

  export type OauthIdentityOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrder
    provider?: SortOrder
    providerUserId?: SortOrder
    googleSub?: SortOrderInput | SortOrder
    providerEmail?: SortOrder
    providerEmailVerified?: SortOrder
    providerName?: SortOrderInput | SortOrder
    linkedVia?: SortOrder
    lastUsedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    user?: IdentifierOrderByWithRelationInput
  }

  export type OauthIdentityWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    provider_providerUserId?: OauthIdentityProviderProviderUserIdCompoundUniqueInput
    userId_provider?: OauthIdentityUserIdProviderCompoundUniqueInput
    AND?: OauthIdentityWhereInput | OauthIdentityWhereInput[]
    OR?: OauthIdentityWhereInput[]
    NOT?: OauthIdentityWhereInput | OauthIdentityWhereInput[]
    userId?: UuidFilter<"OauthIdentity"> | string
    provider?: EnumOauthProviderFilter<"OauthIdentity"> | $Enums.OauthProvider
    providerUserId?: StringFilter<"OauthIdentity"> | string
    googleSub?: StringNullableFilter<"OauthIdentity"> | string | null
    providerEmail?: StringFilter<"OauthIdentity"> | string
    providerEmailVerified?: BoolFilter<"OauthIdentity"> | boolean
    providerName?: StringNullableFilter<"OauthIdentity"> | string | null
    linkedVia?: EnumOauthLinkMethodFilter<"OauthIdentity"> | $Enums.OauthLinkMethod
    lastUsedAt?: DateTimeFilter<"OauthIdentity"> | Date | string
    createdAt?: DateTimeFilter<"OauthIdentity"> | Date | string
    updatedAt?: DateTimeFilter<"OauthIdentity"> | Date | string
    user?: XOR<IdentifierRelationFilter, IdentifierWhereInput>
  }, "id" | "provider_providerUserId" | "userId_provider">

  export type OauthIdentityOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrder
    provider?: SortOrder
    providerUserId?: SortOrder
    googleSub?: SortOrderInput | SortOrder
    providerEmail?: SortOrder
    providerEmailVerified?: SortOrder
    providerName?: SortOrderInput | SortOrder
    linkedVia?: SortOrder
    lastUsedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: OauthIdentityCountOrderByAggregateInput
    _max?: OauthIdentityMaxOrderByAggregateInput
    _min?: OauthIdentityMinOrderByAggregateInput
  }

  export type OauthIdentityScalarWhereWithAggregatesInput = {
    AND?: OauthIdentityScalarWhereWithAggregatesInput | OauthIdentityScalarWhereWithAggregatesInput[]
    OR?: OauthIdentityScalarWhereWithAggregatesInput[]
    NOT?: OauthIdentityScalarWhereWithAggregatesInput | OauthIdentityScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"OauthIdentity"> | string
    userId?: UuidWithAggregatesFilter<"OauthIdentity"> | string
    provider?: EnumOauthProviderWithAggregatesFilter<"OauthIdentity"> | $Enums.OauthProvider
    providerUserId?: StringWithAggregatesFilter<"OauthIdentity"> | string
    googleSub?: StringNullableWithAggregatesFilter<"OauthIdentity"> | string | null
    providerEmail?: StringWithAggregatesFilter<"OauthIdentity"> | string
    providerEmailVerified?: BoolWithAggregatesFilter<"OauthIdentity"> | boolean
    providerName?: StringNullableWithAggregatesFilter<"OauthIdentity"> | string | null
    linkedVia?: EnumOauthLinkMethodWithAggregatesFilter<"OauthIdentity"> | $Enums.OauthLinkMethod
    lastUsedAt?: DateTimeWithAggregatesFilter<"OauthIdentity"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"OauthIdentity"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"OauthIdentity"> | Date | string
  }

  export type AuthAuditLogWhereInput = {
    AND?: AuthAuditLogWhereInput | AuthAuditLogWhereInput[]
    OR?: AuthAuditLogWhereInput[]
    NOT?: AuthAuditLogWhereInput | AuthAuditLogWhereInput[]
    id?: UuidFilter<"AuthAuditLog"> | string
    userId?: UuidNullableFilter<"AuthAuditLog"> | string | null
    emailAttempted?: StringNullableFilter<"AuthAuditLog"> | string | null
    eventType?: EnumSecurityEventTypeFilter<"AuthAuditLog"> | $Enums.SecurityEventType
    flowIntent?: EnumAuthFlowIntentNullableFilter<"AuthAuditLog"> | $Enums.AuthFlowIntent | null
    nginxRequestId?: StringNullableFilter<"AuthAuditLog"> | string | null
    clientIp?: StringFilter<"AuthAuditLog"> | string
    deviceFingerprintHash?: StringNullableFilter<"AuthAuditLog"> | string | null
    userAgent?: StringNullableFilter<"AuthAuditLog"> | string | null
    metadata?: JsonNullableFilter<"AuthAuditLog">
    createdAt?: DateTimeFilter<"AuthAuditLog"> | Date | string
    user?: XOR<IdentifierNullableRelationFilter, IdentifierWhereInput> | null
  }

  export type AuthAuditLogOrderByWithRelationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    emailAttempted?: SortOrderInput | SortOrder
    eventType?: SortOrder
    flowIntent?: SortOrderInput | SortOrder
    nginxRequestId?: SortOrderInput | SortOrder
    clientIp?: SortOrder
    deviceFingerprintHash?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    metadata?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    user?: IdentifierOrderByWithRelationInput
  }

  export type AuthAuditLogWhereUniqueInput = Prisma.AtLeast<{
    id?: string
    AND?: AuthAuditLogWhereInput | AuthAuditLogWhereInput[]
    OR?: AuthAuditLogWhereInput[]
    NOT?: AuthAuditLogWhereInput | AuthAuditLogWhereInput[]
    userId?: UuidNullableFilter<"AuthAuditLog"> | string | null
    emailAttempted?: StringNullableFilter<"AuthAuditLog"> | string | null
    eventType?: EnumSecurityEventTypeFilter<"AuthAuditLog"> | $Enums.SecurityEventType
    flowIntent?: EnumAuthFlowIntentNullableFilter<"AuthAuditLog"> | $Enums.AuthFlowIntent | null
    nginxRequestId?: StringNullableFilter<"AuthAuditLog"> | string | null
    clientIp?: StringFilter<"AuthAuditLog"> | string
    deviceFingerprintHash?: StringNullableFilter<"AuthAuditLog"> | string | null
    userAgent?: StringNullableFilter<"AuthAuditLog"> | string | null
    metadata?: JsonNullableFilter<"AuthAuditLog">
    createdAt?: DateTimeFilter<"AuthAuditLog"> | Date | string
    user?: XOR<IdentifierNullableRelationFilter, IdentifierWhereInput> | null
  }, "id">

  export type AuthAuditLogOrderByWithAggregationInput = {
    id?: SortOrder
    userId?: SortOrderInput | SortOrder
    emailAttempted?: SortOrderInput | SortOrder
    eventType?: SortOrder
    flowIntent?: SortOrderInput | SortOrder
    nginxRequestId?: SortOrderInput | SortOrder
    clientIp?: SortOrder
    deviceFingerprintHash?: SortOrderInput | SortOrder
    userAgent?: SortOrderInput | SortOrder
    metadata?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: AuthAuditLogCountOrderByAggregateInput
    _max?: AuthAuditLogMaxOrderByAggregateInput
    _min?: AuthAuditLogMinOrderByAggregateInput
  }

  export type AuthAuditLogScalarWhereWithAggregatesInput = {
    AND?: AuthAuditLogScalarWhereWithAggregatesInput | AuthAuditLogScalarWhereWithAggregatesInput[]
    OR?: AuthAuditLogScalarWhereWithAggregatesInput[]
    NOT?: AuthAuditLogScalarWhereWithAggregatesInput | AuthAuditLogScalarWhereWithAggregatesInput[]
    id?: UuidWithAggregatesFilter<"AuthAuditLog"> | string
    userId?: UuidNullableWithAggregatesFilter<"AuthAuditLog"> | string | null
    emailAttempted?: StringNullableWithAggregatesFilter<"AuthAuditLog"> | string | null
    eventType?: EnumSecurityEventTypeWithAggregatesFilter<"AuthAuditLog"> | $Enums.SecurityEventType
    flowIntent?: EnumAuthFlowIntentNullableWithAggregatesFilter<"AuthAuditLog"> | $Enums.AuthFlowIntent | null
    nginxRequestId?: StringNullableWithAggregatesFilter<"AuthAuditLog"> | string | null
    clientIp?: StringWithAggregatesFilter<"AuthAuditLog"> | string
    deviceFingerprintHash?: StringNullableWithAggregatesFilter<"AuthAuditLog"> | string | null
    userAgent?: StringNullableWithAggregatesFilter<"AuthAuditLog"> | string | null
    metadata?: JsonNullableWithAggregatesFilter<"AuthAuditLog">
    createdAt?: DateTimeWithAggregatesFilter<"AuthAuditLog"> | Date | string
  }

  export type IdentifierCreateInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    image?: string | null
    role?: $Enums.UserRole
    isVerified?: boolean
    emailVerifiedAt?: Date | string | null
    phoneNumber?: string | null
    phoneVerifiedAt?: Date | string | null
    accountStatus?: $Enums.AuthAccountStatus
    passwordChangedAt?: Date | string | null
    suspendedAt?: Date | string | null
    suspensionReason?: string | null
    blockedAt?: Date | string | null
    blockedReason?: string | null
    deletedAt?: Date | string | null
    mfaFailedAttempts?: number
    mfaLastFailedAt?: Date | string | null
    mfaLockedUntil?: Date | string | null
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    signupRiskEvaluations?: SignupRiskEvaluationCreateNestedManyWithoutUserInput
    otpChallenges?: OtpChallengeCreateNestedManyWithoutUserInput
    trustedDevices?: TrustedDeviceCreateNestedManyWithoutUserInput
    sessions?: UserSessionCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenCreateNestedManyWithoutUserInput
    oauthIdentities?: OauthIdentityCreateNestedManyWithoutUserInput
    authAuditLogs?: AuthAuditLogCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
  }

  export type IdentifierUncheckedCreateInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    image?: string | null
    role?: $Enums.UserRole
    isVerified?: boolean
    emailVerifiedAt?: Date | string | null
    phoneNumber?: string | null
    phoneVerifiedAt?: Date | string | null
    accountStatus?: $Enums.AuthAccountStatus
    passwordChangedAt?: Date | string | null
    suspendedAt?: Date | string | null
    suspensionReason?: string | null
    blockedAt?: Date | string | null
    blockedReason?: string | null
    deletedAt?: Date | string | null
    mfaFailedAttempts?: number
    mfaLastFailedAt?: Date | string | null
    mfaLockedUntil?: Date | string | null
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUncheckedCreateNestedManyWithoutUserInput
    otpChallenges?: OtpChallengeUncheckedCreateNestedManyWithoutUserInput
    trustedDevices?: TrustedDeviceUncheckedCreateNestedManyWithoutUserInput
    sessions?: UserSessionUncheckedCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    oauthIdentities?: OauthIdentityUncheckedCreateNestedManyWithoutUserInput
    authAuditLogs?: AuthAuditLogUncheckedCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type IdentifierUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accountStatus?: EnumAuthAccountStatusFieldUpdateOperationsInput | $Enums.AuthAccountStatus
    passwordChangedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspendedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspensionReason?: NullableStringFieldUpdateOperationsInput | string | null
    blockedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    blockedReason?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaFailedAttempts?: IntFieldUpdateOperationsInput | number
    mfaLastFailedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaLockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUpdateManyWithoutUserNestedInput
    otpChallenges?: OtpChallengeUpdateManyWithoutUserNestedInput
    trustedDevices?: TrustedDeviceUpdateManyWithoutUserNestedInput
    sessions?: UserSessionUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUpdateManyWithoutUserNestedInput
    oauthIdentities?: OauthIdentityUpdateManyWithoutUserNestedInput
    authAuditLogs?: AuthAuditLogUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
  }

  export type IdentifierUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accountStatus?: EnumAuthAccountStatusFieldUpdateOperationsInput | $Enums.AuthAccountStatus
    passwordChangedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspendedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspensionReason?: NullableStringFieldUpdateOperationsInput | string | null
    blockedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    blockedReason?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaFailedAttempts?: IntFieldUpdateOperationsInput | number
    mfaLastFailedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaLockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUncheckedUpdateManyWithoutUserNestedInput
    otpChallenges?: OtpChallengeUncheckedUpdateManyWithoutUserNestedInput
    trustedDevices?: TrustedDeviceUncheckedUpdateManyWithoutUserNestedInput
    sessions?: UserSessionUncheckedUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    oauthIdentities?: OauthIdentityUncheckedUpdateManyWithoutUserNestedInput
    authAuditLogs?: AuthAuditLogUncheckedUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type IdentifierCreateManyInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    image?: string | null
    role?: $Enums.UserRole
    isVerified?: boolean
    emailVerifiedAt?: Date | string | null
    phoneNumber?: string | null
    phoneVerifiedAt?: Date | string | null
    accountStatus?: $Enums.AuthAccountStatus
    passwordChangedAt?: Date | string | null
    suspendedAt?: Date | string | null
    suspensionReason?: string | null
    blockedAt?: Date | string | null
    blockedReason?: string | null
    deletedAt?: Date | string | null
    mfaFailedAttempts?: number
    mfaLastFailedAt?: Date | string | null
    mfaLockedUntil?: Date | string | null
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type IdentifierUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accountStatus?: EnumAuthAccountStatusFieldUpdateOperationsInput | $Enums.AuthAccountStatus
    passwordChangedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspendedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspensionReason?: NullableStringFieldUpdateOperationsInput | string | null
    blockedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    blockedReason?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaFailedAttempts?: IntFieldUpdateOperationsInput | number
    mfaLastFailedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaLockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IdentifierUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accountStatus?: EnumAuthAccountStatusFieldUpdateOperationsInput | $Enums.AuthAccountStatus
    passwordChangedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspendedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspensionReason?: NullableStringFieldUpdateOperationsInput | string | null
    blockedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    blockedReason?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaFailedAttempts?: IntFieldUpdateOperationsInput | number
    mfaLastFailedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaLockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SignupRiskEvaluationCreateInput = {
    id?: string
    emailNormalized?: string | null
    flowIntent: $Enums.AuthFlowIntent
    edgeRequestId: string
    wafBotScore?: number | null
    wafBotSignals?: SignupRiskEvaluationCreatewafBotSignalsInput | string[]
    wafIpReputation?: string | null
    wafSecurityAction: $Enums.WafSecurityAction
    wafChallengeType?: $Enums.WafChallengeType | null
    wafChallengeStatus?: $Enums.WafChallengeStatus
    wafRateLimitTriggered?: boolean
    nginxRequestId: string
    clientIp: string
    peerIp: string
    requestMethod: string
    requestUri: string
    connectionConcurrency?: number | null
    connectionLimitStatus: $Enums.NginxLimitStatus
    localRateLimitOutcome: $Enums.NginxLimitStatus
    gatewayRequestId: string
    gatewayRateLimitStatus: $Enums.GatewayDecisionStatus
    gatewayPolicyStatus: $Enums.GatewayPolicyStatus
    upstreamService?: string
    deviceFingerprintHash: string
    userAgent: string
    coarseLocation?: string | null
    isDisposableEmail?: boolean
    isRateOrSubnetSurge?: boolean
    totalRiskScore: number
    decision: $Enums.RiskDecision
    riskOtpPassed?: boolean | null
    createdAt?: Date | string
    user?: IdentifierCreateNestedOneWithoutSignupRiskEvaluationsInput
    riskOtpChallenge?: OtpChallengeCreateNestedOneWithoutRiskEvaluationsInput
    oauthPkceStates?: OauthPkceStateCreateNestedManyWithoutRiskEvaluationInput
  }

  export type SignupRiskEvaluationUncheckedCreateInput = {
    id?: string
    userId?: string | null
    emailNormalized?: string | null
    flowIntent: $Enums.AuthFlowIntent
    edgeRequestId: string
    wafBotScore?: number | null
    wafBotSignals?: SignupRiskEvaluationCreatewafBotSignalsInput | string[]
    wafIpReputation?: string | null
    wafSecurityAction: $Enums.WafSecurityAction
    wafChallengeType?: $Enums.WafChallengeType | null
    wafChallengeStatus?: $Enums.WafChallengeStatus
    wafRateLimitTriggered?: boolean
    nginxRequestId: string
    clientIp: string
    peerIp: string
    requestMethod: string
    requestUri: string
    connectionConcurrency?: number | null
    connectionLimitStatus: $Enums.NginxLimitStatus
    localRateLimitOutcome: $Enums.NginxLimitStatus
    gatewayRequestId: string
    gatewayRateLimitStatus: $Enums.GatewayDecisionStatus
    gatewayPolicyStatus: $Enums.GatewayPolicyStatus
    upstreamService?: string
    deviceFingerprintHash: string
    userAgent: string
    coarseLocation?: string | null
    isDisposableEmail?: boolean
    isRateOrSubnetSurge?: boolean
    totalRiskScore: number
    decision: $Enums.RiskDecision
    riskOtpChallengeId?: string | null
    riskOtpPassed?: boolean | null
    createdAt?: Date | string
    oauthPkceStates?: OauthPkceStateUncheckedCreateNestedManyWithoutRiskEvaluationInput
  }

  export type SignupRiskEvaluationUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    emailNormalized?: NullableStringFieldUpdateOperationsInput | string | null
    flowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    edgeRequestId?: StringFieldUpdateOperationsInput | string
    wafBotScore?: NullableIntFieldUpdateOperationsInput | number | null
    wafBotSignals?: SignupRiskEvaluationUpdatewafBotSignalsInput | string[]
    wafIpReputation?: NullableStringFieldUpdateOperationsInput | string | null
    wafSecurityAction?: EnumWafSecurityActionFieldUpdateOperationsInput | $Enums.WafSecurityAction
    wafChallengeType?: NullableEnumWafChallengeTypeFieldUpdateOperationsInput | $Enums.WafChallengeType | null
    wafChallengeStatus?: EnumWafChallengeStatusFieldUpdateOperationsInput | $Enums.WafChallengeStatus
    wafRateLimitTriggered?: BoolFieldUpdateOperationsInput | boolean
    nginxRequestId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    peerIp?: StringFieldUpdateOperationsInput | string
    requestMethod?: StringFieldUpdateOperationsInput | string
    requestUri?: StringFieldUpdateOperationsInput | string
    connectionConcurrency?: NullableIntFieldUpdateOperationsInput | number | null
    connectionLimitStatus?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    localRateLimitOutcome?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    gatewayRequestId?: StringFieldUpdateOperationsInput | string
    gatewayRateLimitStatus?: EnumGatewayDecisionStatusFieldUpdateOperationsInput | $Enums.GatewayDecisionStatus
    gatewayPolicyStatus?: EnumGatewayPolicyStatusFieldUpdateOperationsInput | $Enums.GatewayPolicyStatus
    upstreamService?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    userAgent?: StringFieldUpdateOperationsInput | string
    coarseLocation?: NullableStringFieldUpdateOperationsInput | string | null
    isDisposableEmail?: BoolFieldUpdateOperationsInput | boolean
    isRateOrSubnetSurge?: BoolFieldUpdateOperationsInput | boolean
    totalRiskScore?: IntFieldUpdateOperationsInput | number
    decision?: EnumRiskDecisionFieldUpdateOperationsInput | $Enums.RiskDecision
    riskOtpPassed?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: IdentifierUpdateOneWithoutSignupRiskEvaluationsNestedInput
    riskOtpChallenge?: OtpChallengeUpdateOneWithoutRiskEvaluationsNestedInput
    oauthPkceStates?: OauthPkceStateUpdateManyWithoutRiskEvaluationNestedInput
  }

  export type SignupRiskEvaluationUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    emailNormalized?: NullableStringFieldUpdateOperationsInput | string | null
    flowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    edgeRequestId?: StringFieldUpdateOperationsInput | string
    wafBotScore?: NullableIntFieldUpdateOperationsInput | number | null
    wafBotSignals?: SignupRiskEvaluationUpdatewafBotSignalsInput | string[]
    wafIpReputation?: NullableStringFieldUpdateOperationsInput | string | null
    wafSecurityAction?: EnumWafSecurityActionFieldUpdateOperationsInput | $Enums.WafSecurityAction
    wafChallengeType?: NullableEnumWafChallengeTypeFieldUpdateOperationsInput | $Enums.WafChallengeType | null
    wafChallengeStatus?: EnumWafChallengeStatusFieldUpdateOperationsInput | $Enums.WafChallengeStatus
    wafRateLimitTriggered?: BoolFieldUpdateOperationsInput | boolean
    nginxRequestId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    peerIp?: StringFieldUpdateOperationsInput | string
    requestMethod?: StringFieldUpdateOperationsInput | string
    requestUri?: StringFieldUpdateOperationsInput | string
    connectionConcurrency?: NullableIntFieldUpdateOperationsInput | number | null
    connectionLimitStatus?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    localRateLimitOutcome?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    gatewayRequestId?: StringFieldUpdateOperationsInput | string
    gatewayRateLimitStatus?: EnumGatewayDecisionStatusFieldUpdateOperationsInput | $Enums.GatewayDecisionStatus
    gatewayPolicyStatus?: EnumGatewayPolicyStatusFieldUpdateOperationsInput | $Enums.GatewayPolicyStatus
    upstreamService?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    userAgent?: StringFieldUpdateOperationsInput | string
    coarseLocation?: NullableStringFieldUpdateOperationsInput | string | null
    isDisposableEmail?: BoolFieldUpdateOperationsInput | boolean
    isRateOrSubnetSurge?: BoolFieldUpdateOperationsInput | boolean
    totalRiskScore?: IntFieldUpdateOperationsInput | number
    decision?: EnumRiskDecisionFieldUpdateOperationsInput | $Enums.RiskDecision
    riskOtpChallengeId?: NullableStringFieldUpdateOperationsInput | string | null
    riskOtpPassed?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    oauthPkceStates?: OauthPkceStateUncheckedUpdateManyWithoutRiskEvaluationNestedInput
  }

  export type SignupRiskEvaluationCreateManyInput = {
    id?: string
    userId?: string | null
    emailNormalized?: string | null
    flowIntent: $Enums.AuthFlowIntent
    edgeRequestId: string
    wafBotScore?: number | null
    wafBotSignals?: SignupRiskEvaluationCreatewafBotSignalsInput | string[]
    wafIpReputation?: string | null
    wafSecurityAction: $Enums.WafSecurityAction
    wafChallengeType?: $Enums.WafChallengeType | null
    wafChallengeStatus?: $Enums.WafChallengeStatus
    wafRateLimitTriggered?: boolean
    nginxRequestId: string
    clientIp: string
    peerIp: string
    requestMethod: string
    requestUri: string
    connectionConcurrency?: number | null
    connectionLimitStatus: $Enums.NginxLimitStatus
    localRateLimitOutcome: $Enums.NginxLimitStatus
    gatewayRequestId: string
    gatewayRateLimitStatus: $Enums.GatewayDecisionStatus
    gatewayPolicyStatus: $Enums.GatewayPolicyStatus
    upstreamService?: string
    deviceFingerprintHash: string
    userAgent: string
    coarseLocation?: string | null
    isDisposableEmail?: boolean
    isRateOrSubnetSurge?: boolean
    totalRiskScore: number
    decision: $Enums.RiskDecision
    riskOtpChallengeId?: string | null
    riskOtpPassed?: boolean | null
    createdAt?: Date | string
  }

  export type SignupRiskEvaluationUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    emailNormalized?: NullableStringFieldUpdateOperationsInput | string | null
    flowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    edgeRequestId?: StringFieldUpdateOperationsInput | string
    wafBotScore?: NullableIntFieldUpdateOperationsInput | number | null
    wafBotSignals?: SignupRiskEvaluationUpdatewafBotSignalsInput | string[]
    wafIpReputation?: NullableStringFieldUpdateOperationsInput | string | null
    wafSecurityAction?: EnumWafSecurityActionFieldUpdateOperationsInput | $Enums.WafSecurityAction
    wafChallengeType?: NullableEnumWafChallengeTypeFieldUpdateOperationsInput | $Enums.WafChallengeType | null
    wafChallengeStatus?: EnumWafChallengeStatusFieldUpdateOperationsInput | $Enums.WafChallengeStatus
    wafRateLimitTriggered?: BoolFieldUpdateOperationsInput | boolean
    nginxRequestId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    peerIp?: StringFieldUpdateOperationsInput | string
    requestMethod?: StringFieldUpdateOperationsInput | string
    requestUri?: StringFieldUpdateOperationsInput | string
    connectionConcurrency?: NullableIntFieldUpdateOperationsInput | number | null
    connectionLimitStatus?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    localRateLimitOutcome?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    gatewayRequestId?: StringFieldUpdateOperationsInput | string
    gatewayRateLimitStatus?: EnumGatewayDecisionStatusFieldUpdateOperationsInput | $Enums.GatewayDecisionStatus
    gatewayPolicyStatus?: EnumGatewayPolicyStatusFieldUpdateOperationsInput | $Enums.GatewayPolicyStatus
    upstreamService?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    userAgent?: StringFieldUpdateOperationsInput | string
    coarseLocation?: NullableStringFieldUpdateOperationsInput | string | null
    isDisposableEmail?: BoolFieldUpdateOperationsInput | boolean
    isRateOrSubnetSurge?: BoolFieldUpdateOperationsInput | boolean
    totalRiskScore?: IntFieldUpdateOperationsInput | number
    decision?: EnumRiskDecisionFieldUpdateOperationsInput | $Enums.RiskDecision
    riskOtpPassed?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SignupRiskEvaluationUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    emailNormalized?: NullableStringFieldUpdateOperationsInput | string | null
    flowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    edgeRequestId?: StringFieldUpdateOperationsInput | string
    wafBotScore?: NullableIntFieldUpdateOperationsInput | number | null
    wafBotSignals?: SignupRiskEvaluationUpdatewafBotSignalsInput | string[]
    wafIpReputation?: NullableStringFieldUpdateOperationsInput | string | null
    wafSecurityAction?: EnumWafSecurityActionFieldUpdateOperationsInput | $Enums.WafSecurityAction
    wafChallengeType?: NullableEnumWafChallengeTypeFieldUpdateOperationsInput | $Enums.WafChallengeType | null
    wafChallengeStatus?: EnumWafChallengeStatusFieldUpdateOperationsInput | $Enums.WafChallengeStatus
    wafRateLimitTriggered?: BoolFieldUpdateOperationsInput | boolean
    nginxRequestId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    peerIp?: StringFieldUpdateOperationsInput | string
    requestMethod?: StringFieldUpdateOperationsInput | string
    requestUri?: StringFieldUpdateOperationsInput | string
    connectionConcurrency?: NullableIntFieldUpdateOperationsInput | number | null
    connectionLimitStatus?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    localRateLimitOutcome?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    gatewayRequestId?: StringFieldUpdateOperationsInput | string
    gatewayRateLimitStatus?: EnumGatewayDecisionStatusFieldUpdateOperationsInput | $Enums.GatewayDecisionStatus
    gatewayPolicyStatus?: EnumGatewayPolicyStatusFieldUpdateOperationsInput | $Enums.GatewayPolicyStatus
    upstreamService?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    userAgent?: StringFieldUpdateOperationsInput | string
    coarseLocation?: NullableStringFieldUpdateOperationsInput | string | null
    isDisposableEmail?: BoolFieldUpdateOperationsInput | boolean
    isRateOrSubnetSurge?: BoolFieldUpdateOperationsInput | boolean
    totalRiskScore?: IntFieldUpdateOperationsInput | number
    decision?: EnumRiskDecisionFieldUpdateOperationsInput | $Enums.RiskDecision
    riskOtpChallengeId?: NullableStringFieldUpdateOperationsInput | string | null
    riskOtpPassed?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OtpChallengeCreateInput = {
    id?: string
    emailNormalized: string
    purpose: $Enums.OtpPurpose
    originatingFlow: $Enums.OtpOriginatingFlow
    originatingFlowIntent: $Enums.AuthFlowIntent
    otpHash: string
    attempts?: number
    maxAttempts?: number
    isLocked?: boolean
    pendingOauthProvider?: $Enums.OauthProvider | null
    pendingOauthSub?: string | null
    pendingOauthName?: string | null
    requestIp: string
    deviceFingerprintHash: string
    expiresAt: Date | string
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    createdAt?: Date | string
    user?: IdentifierCreateNestedOneWithoutOtpChallengesInput
    riskEvaluations?: SignupRiskEvaluationCreateNestedManyWithoutRiskOtpChallengeInput
    passwordResetToken?: PasswordResetTokenCreateNestedOneWithoutOtpChallengeInput
  }

  export type OtpChallengeUncheckedCreateInput = {
    id?: string
    userId?: string | null
    emailNormalized: string
    purpose: $Enums.OtpPurpose
    originatingFlow: $Enums.OtpOriginatingFlow
    originatingFlowIntent: $Enums.AuthFlowIntent
    otpHash: string
    attempts?: number
    maxAttempts?: number
    isLocked?: boolean
    pendingOauthProvider?: $Enums.OauthProvider | null
    pendingOauthSub?: string | null
    pendingOauthName?: string | null
    requestIp: string
    deviceFingerprintHash: string
    expiresAt: Date | string
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    createdAt?: Date | string
    riskEvaluations?: SignupRiskEvaluationUncheckedCreateNestedManyWithoutRiskOtpChallengeInput
    passwordResetToken?: PasswordResetTokenUncheckedCreateNestedOneWithoutOtpChallengeInput
  }

  export type OtpChallengeUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    emailNormalized?: StringFieldUpdateOperationsInput | string
    purpose?: EnumOtpPurposeFieldUpdateOperationsInput | $Enums.OtpPurpose
    originatingFlow?: EnumOtpOriginatingFlowFieldUpdateOperationsInput | $Enums.OtpOriginatingFlow
    originatingFlowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    otpHash?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    maxAttempts?: IntFieldUpdateOperationsInput | number
    isLocked?: BoolFieldUpdateOperationsInput | boolean
    pendingOauthProvider?: NullableEnumOauthProviderFieldUpdateOperationsInput | $Enums.OauthProvider | null
    pendingOauthSub?: NullableStringFieldUpdateOperationsInput | string | null
    pendingOauthName?: NullableStringFieldUpdateOperationsInput | string | null
    requestIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: IdentifierUpdateOneWithoutOtpChallengesNestedInput
    riskEvaluations?: SignupRiskEvaluationUpdateManyWithoutRiskOtpChallengeNestedInput
    passwordResetToken?: PasswordResetTokenUpdateOneWithoutOtpChallengeNestedInput
  }

  export type OtpChallengeUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    emailNormalized?: StringFieldUpdateOperationsInput | string
    purpose?: EnumOtpPurposeFieldUpdateOperationsInput | $Enums.OtpPurpose
    originatingFlow?: EnumOtpOriginatingFlowFieldUpdateOperationsInput | $Enums.OtpOriginatingFlow
    originatingFlowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    otpHash?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    maxAttempts?: IntFieldUpdateOperationsInput | number
    isLocked?: BoolFieldUpdateOperationsInput | boolean
    pendingOauthProvider?: NullableEnumOauthProviderFieldUpdateOperationsInput | $Enums.OauthProvider | null
    pendingOauthSub?: NullableStringFieldUpdateOperationsInput | string | null
    pendingOauthName?: NullableStringFieldUpdateOperationsInput | string | null
    requestIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    riskEvaluations?: SignupRiskEvaluationUncheckedUpdateManyWithoutRiskOtpChallengeNestedInput
    passwordResetToken?: PasswordResetTokenUncheckedUpdateOneWithoutOtpChallengeNestedInput
  }

  export type OtpChallengeCreateManyInput = {
    id?: string
    userId?: string | null
    emailNormalized: string
    purpose: $Enums.OtpPurpose
    originatingFlow: $Enums.OtpOriginatingFlow
    originatingFlowIntent: $Enums.AuthFlowIntent
    otpHash: string
    attempts?: number
    maxAttempts?: number
    isLocked?: boolean
    pendingOauthProvider?: $Enums.OauthProvider | null
    pendingOauthSub?: string | null
    pendingOauthName?: string | null
    requestIp: string
    deviceFingerprintHash: string
    expiresAt: Date | string
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type OtpChallengeUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    emailNormalized?: StringFieldUpdateOperationsInput | string
    purpose?: EnumOtpPurposeFieldUpdateOperationsInput | $Enums.OtpPurpose
    originatingFlow?: EnumOtpOriginatingFlowFieldUpdateOperationsInput | $Enums.OtpOriginatingFlow
    originatingFlowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    otpHash?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    maxAttempts?: IntFieldUpdateOperationsInput | number
    isLocked?: BoolFieldUpdateOperationsInput | boolean
    pendingOauthProvider?: NullableEnumOauthProviderFieldUpdateOperationsInput | $Enums.OauthProvider | null
    pendingOauthSub?: NullableStringFieldUpdateOperationsInput | string | null
    pendingOauthName?: NullableStringFieldUpdateOperationsInput | string | null
    requestIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OtpChallengeUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    emailNormalized?: StringFieldUpdateOperationsInput | string
    purpose?: EnumOtpPurposeFieldUpdateOperationsInput | $Enums.OtpPurpose
    originatingFlow?: EnumOtpOriginatingFlowFieldUpdateOperationsInput | $Enums.OtpOriginatingFlow
    originatingFlowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    otpHash?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    maxAttempts?: IntFieldUpdateOperationsInput | number
    isLocked?: BoolFieldUpdateOperationsInput | boolean
    pendingOauthProvider?: NullableEnumOauthProviderFieldUpdateOperationsInput | $Enums.OauthProvider | null
    pendingOauthSub?: NullableStringFieldUpdateOperationsInput | string | null
    pendingOauthName?: NullableStringFieldUpdateOperationsInput | string | null
    requestIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PasswordResetTokenCreateInput = {
    id?: string
    tokenHash: string
    expiresAt: Date | string
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    createdAt?: Date | string
    user: IdentifierCreateNestedOneWithoutPasswordResetTokensInput
    otpChallenge: OtpChallengeCreateNestedOneWithoutPasswordResetTokenInput
  }

  export type PasswordResetTokenUncheckedCreateInput = {
    id?: string
    userId: string
    otpChallengeId: string
    tokenHash: string
    expiresAt: Date | string
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type PasswordResetTokenUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: IdentifierUpdateOneRequiredWithoutPasswordResetTokensNestedInput
    otpChallenge?: OtpChallengeUpdateOneRequiredWithoutPasswordResetTokenNestedInput
  }

  export type PasswordResetTokenUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    otpChallengeId?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PasswordResetTokenCreateManyInput = {
    id?: string
    userId: string
    otpChallengeId: string
    tokenHash: string
    expiresAt: Date | string
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type PasswordResetTokenUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PasswordResetTokenUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    otpChallengeId?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TrustedDeviceCreateInput = {
    id?: string
    deviceFingerprintHash: string
    browser?: string | null
    os?: string | null
    userAgent: string
    lastIp: string
    coarseLocation?: string | null
    isInitialSignupDevice?: boolean
    isRevoked?: boolean
    lastSeenAt?: Date | string
    trustedUntil: Date | string
    createdAt?: Date | string
    user: IdentifierCreateNestedOneWithoutTrustedDevicesInput
    sessions?: UserSessionCreateNestedManyWithoutTrustedDeviceInput
  }

  export type TrustedDeviceUncheckedCreateInput = {
    id?: string
    userId: string
    deviceFingerprintHash: string
    browser?: string | null
    os?: string | null
    userAgent: string
    lastIp: string
    coarseLocation?: string | null
    isInitialSignupDevice?: boolean
    isRevoked?: boolean
    lastSeenAt?: Date | string
    trustedUntil: Date | string
    createdAt?: Date | string
    sessions?: UserSessionUncheckedCreateNestedManyWithoutTrustedDeviceInput
  }

  export type TrustedDeviceUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    browser?: NullableStringFieldUpdateOperationsInput | string | null
    os?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: StringFieldUpdateOperationsInput | string
    lastIp?: StringFieldUpdateOperationsInput | string
    coarseLocation?: NullableStringFieldUpdateOperationsInput | string | null
    isInitialSignupDevice?: BoolFieldUpdateOperationsInput | boolean
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    lastSeenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    trustedUntil?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: IdentifierUpdateOneRequiredWithoutTrustedDevicesNestedInput
    sessions?: UserSessionUpdateManyWithoutTrustedDeviceNestedInput
  }

  export type TrustedDeviceUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    browser?: NullableStringFieldUpdateOperationsInput | string | null
    os?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: StringFieldUpdateOperationsInput | string
    lastIp?: StringFieldUpdateOperationsInput | string
    coarseLocation?: NullableStringFieldUpdateOperationsInput | string | null
    isInitialSignupDevice?: BoolFieldUpdateOperationsInput | boolean
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    lastSeenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    trustedUntil?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: UserSessionUncheckedUpdateManyWithoutTrustedDeviceNestedInput
  }

  export type TrustedDeviceCreateManyInput = {
    id?: string
    userId: string
    deviceFingerprintHash: string
    browser?: string | null
    os?: string | null
    userAgent: string
    lastIp: string
    coarseLocation?: string | null
    isInitialSignupDevice?: boolean
    isRevoked?: boolean
    lastSeenAt?: Date | string
    trustedUntil: Date | string
    createdAt?: Date | string
  }

  export type TrustedDeviceUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    browser?: NullableStringFieldUpdateOperationsInput | string | null
    os?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: StringFieldUpdateOperationsInput | string
    lastIp?: StringFieldUpdateOperationsInput | string
    coarseLocation?: NullableStringFieldUpdateOperationsInput | string | null
    isInitialSignupDevice?: BoolFieldUpdateOperationsInput | boolean
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    lastSeenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    trustedUntil?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TrustedDeviceUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    browser?: NullableStringFieldUpdateOperationsInput | string | null
    os?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: StringFieldUpdateOperationsInput | string
    lastIp?: StringFieldUpdateOperationsInput | string
    coarseLocation?: NullableStringFieldUpdateOperationsInput | string | null
    isInitialSignupDevice?: BoolFieldUpdateOperationsInput | boolean
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    lastSeenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    trustedUntil?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserSessionCreateInput = {
    id?: string
    familyId?: string
    clientIp: string
    deviceFingerprintHash: string
    isActive?: boolean
    revokedAt?: Date | string | null
    revokeReason?: $Enums.SessionRevokeReason | null
    lastActiveAt?: Date | string
    expiresAt: Date | string
    createdAt?: Date | string
    user: IdentifierCreateNestedOneWithoutSessionsInput
    trustedDevice?: TrustedDeviceCreateNestedOneWithoutSessionsInput
    refreshTokens?: RefreshTokenCreateNestedManyWithoutSessionInput
  }

  export type UserSessionUncheckedCreateInput = {
    id?: string
    userId: string
    trustedDeviceId?: string | null
    familyId?: string
    clientIp: string
    deviceFingerprintHash: string
    isActive?: boolean
    revokedAt?: Date | string | null
    revokeReason?: $Enums.SessionRevokeReason | null
    lastActiveAt?: Date | string
    expiresAt: Date | string
    createdAt?: Date | string
    refreshTokens?: RefreshTokenUncheckedCreateNestedManyWithoutSessionInput
  }

  export type UserSessionUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokeReason?: NullableEnumSessionRevokeReasonFieldUpdateOperationsInput | $Enums.SessionRevokeReason | null
    lastActiveAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: IdentifierUpdateOneRequiredWithoutSessionsNestedInput
    trustedDevice?: TrustedDeviceUpdateOneWithoutSessionsNestedInput
    refreshTokens?: RefreshTokenUpdateManyWithoutSessionNestedInput
  }

  export type UserSessionUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    trustedDeviceId?: NullableStringFieldUpdateOperationsInput | string | null
    familyId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokeReason?: NullableEnumSessionRevokeReasonFieldUpdateOperationsInput | $Enums.SessionRevokeReason | null
    lastActiveAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    refreshTokens?: RefreshTokenUncheckedUpdateManyWithoutSessionNestedInput
  }

  export type UserSessionCreateManyInput = {
    id?: string
    userId: string
    trustedDeviceId?: string | null
    familyId?: string
    clientIp: string
    deviceFingerprintHash: string
    isActive?: boolean
    revokedAt?: Date | string | null
    revokeReason?: $Enums.SessionRevokeReason | null
    lastActiveAt?: Date | string
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type UserSessionUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokeReason?: NullableEnumSessionRevokeReasonFieldUpdateOperationsInput | $Enums.SessionRevokeReason | null
    lastActiveAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserSessionUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    trustedDeviceId?: NullableStringFieldUpdateOperationsInput | string | null
    familyId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokeReason?: NullableEnumSessionRevokeReasonFieldUpdateOperationsInput | $Enums.SessionRevokeReason | null
    lastActiveAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefreshTokenCreateInput = {
    id?: string
    familyId: string
    tokenHash: string
    isRevoked?: boolean
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    expiresAt: Date | string
    createdAt?: Date | string
    session: UserSessionCreateNestedOneWithoutRefreshTokensInput
    user: IdentifierCreateNestedOneWithoutRefreshTokensInput
    parent?: RefreshTokenCreateNestedOneWithoutChildrenInput
    children?: RefreshTokenCreateNestedManyWithoutParentInput
  }

  export type RefreshTokenUncheckedCreateInput = {
    id?: string
    sessionId: string
    userId: string
    familyId: string
    tokenHash: string
    parentTokenId?: string | null
    isRevoked?: boolean
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    expiresAt: Date | string
    createdAt?: Date | string
    children?: RefreshTokenUncheckedCreateNestedManyWithoutParentInput
  }

  export type RefreshTokenUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    session?: UserSessionUpdateOneRequiredWithoutRefreshTokensNestedInput
    user?: IdentifierUpdateOneRequiredWithoutRefreshTokensNestedInput
    parent?: RefreshTokenUpdateOneWithoutChildrenNestedInput
    children?: RefreshTokenUpdateManyWithoutParentNestedInput
  }

  export type RefreshTokenUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    parentTokenId?: NullableStringFieldUpdateOperationsInput | string | null
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: RefreshTokenUncheckedUpdateManyWithoutParentNestedInput
  }

  export type RefreshTokenCreateManyInput = {
    id?: string
    sessionId: string
    userId: string
    familyId: string
    tokenHash: string
    parentTokenId?: string | null
    isRevoked?: boolean
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type RefreshTokenUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefreshTokenUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    parentTokenId?: NullableStringFieldUpdateOperationsInput | string | null
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OauthPkceStateCreateInput = {
    id?: string
    stateHash: string
    codeVerifierEncrypted: string
    codeChallenge: string
    codeChallengeMethod?: string
    flowIntent: $Enums.AuthFlowIntent
    wasRiskChecked?: boolean
    redirectUri: string
    clientIp: string
    deviceFingerprintHash: string
    userAgent: string
    expiresAt: Date | string
    consumedAt?: Date | string | null
    createdAt?: Date | string
    riskEvaluation?: SignupRiskEvaluationCreateNestedOneWithoutOauthPkceStatesInput
  }

  export type OauthPkceStateUncheckedCreateInput = {
    id?: string
    stateHash: string
    codeVerifierEncrypted: string
    codeChallenge: string
    codeChallengeMethod?: string
    flowIntent: $Enums.AuthFlowIntent
    wasRiskChecked?: boolean
    riskEvaluationId?: string | null
    redirectUri: string
    clientIp: string
    deviceFingerprintHash: string
    userAgent: string
    expiresAt: Date | string
    consumedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type OauthPkceStateUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    stateHash?: StringFieldUpdateOperationsInput | string
    codeVerifierEncrypted?: StringFieldUpdateOperationsInput | string
    codeChallenge?: StringFieldUpdateOperationsInput | string
    codeChallengeMethod?: StringFieldUpdateOperationsInput | string
    flowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    wasRiskChecked?: BoolFieldUpdateOperationsInput | boolean
    redirectUri?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    userAgent?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    consumedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    riskEvaluation?: SignupRiskEvaluationUpdateOneWithoutOauthPkceStatesNestedInput
  }

  export type OauthPkceStateUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    stateHash?: StringFieldUpdateOperationsInput | string
    codeVerifierEncrypted?: StringFieldUpdateOperationsInput | string
    codeChallenge?: StringFieldUpdateOperationsInput | string
    codeChallengeMethod?: StringFieldUpdateOperationsInput | string
    flowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    wasRiskChecked?: BoolFieldUpdateOperationsInput | boolean
    riskEvaluationId?: NullableStringFieldUpdateOperationsInput | string | null
    redirectUri?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    userAgent?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    consumedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OauthPkceStateCreateManyInput = {
    id?: string
    stateHash: string
    codeVerifierEncrypted: string
    codeChallenge: string
    codeChallengeMethod?: string
    flowIntent: $Enums.AuthFlowIntent
    wasRiskChecked?: boolean
    riskEvaluationId?: string | null
    redirectUri: string
    clientIp: string
    deviceFingerprintHash: string
    userAgent: string
    expiresAt: Date | string
    consumedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type OauthPkceStateUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    stateHash?: StringFieldUpdateOperationsInput | string
    codeVerifierEncrypted?: StringFieldUpdateOperationsInput | string
    codeChallenge?: StringFieldUpdateOperationsInput | string
    codeChallengeMethod?: StringFieldUpdateOperationsInput | string
    flowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    wasRiskChecked?: BoolFieldUpdateOperationsInput | boolean
    redirectUri?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    userAgent?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    consumedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OauthPkceStateUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    stateHash?: StringFieldUpdateOperationsInput | string
    codeVerifierEncrypted?: StringFieldUpdateOperationsInput | string
    codeChallenge?: StringFieldUpdateOperationsInput | string
    codeChallengeMethod?: StringFieldUpdateOperationsInput | string
    flowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    wasRiskChecked?: BoolFieldUpdateOperationsInput | boolean
    riskEvaluationId?: NullableStringFieldUpdateOperationsInput | string | null
    redirectUri?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    userAgent?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    consumedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OauthIdentityCreateInput = {
    id?: string
    provider?: $Enums.OauthProvider
    providerUserId: string
    googleSub?: string | null
    providerEmail: string
    providerEmailVerified?: boolean
    providerName?: string | null
    linkedVia: $Enums.OauthLinkMethod
    lastUsedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    user: IdentifierCreateNestedOneWithoutOauthIdentitiesInput
  }

  export type OauthIdentityUncheckedCreateInput = {
    id?: string
    userId: string
    provider?: $Enums.OauthProvider
    providerUserId: string
    googleSub?: string | null
    providerEmail: string
    providerEmailVerified?: boolean
    providerName?: string | null
    linkedVia: $Enums.OauthLinkMethod
    lastUsedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OauthIdentityUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    provider?: EnumOauthProviderFieldUpdateOperationsInput | $Enums.OauthProvider
    providerUserId?: StringFieldUpdateOperationsInput | string
    googleSub?: NullableStringFieldUpdateOperationsInput | string | null
    providerEmail?: StringFieldUpdateOperationsInput | string
    providerEmailVerified?: BoolFieldUpdateOperationsInput | boolean
    providerName?: NullableStringFieldUpdateOperationsInput | string | null
    linkedVia?: EnumOauthLinkMethodFieldUpdateOperationsInput | $Enums.OauthLinkMethod
    lastUsedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: IdentifierUpdateOneRequiredWithoutOauthIdentitiesNestedInput
  }

  export type OauthIdentityUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    provider?: EnumOauthProviderFieldUpdateOperationsInput | $Enums.OauthProvider
    providerUserId?: StringFieldUpdateOperationsInput | string
    googleSub?: NullableStringFieldUpdateOperationsInput | string | null
    providerEmail?: StringFieldUpdateOperationsInput | string
    providerEmailVerified?: BoolFieldUpdateOperationsInput | boolean
    providerName?: NullableStringFieldUpdateOperationsInput | string | null
    linkedVia?: EnumOauthLinkMethodFieldUpdateOperationsInput | $Enums.OauthLinkMethod
    lastUsedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OauthIdentityCreateManyInput = {
    id?: string
    userId: string
    provider?: $Enums.OauthProvider
    providerUserId: string
    googleSub?: string | null
    providerEmail: string
    providerEmailVerified?: boolean
    providerName?: string | null
    linkedVia: $Enums.OauthLinkMethod
    lastUsedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OauthIdentityUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    provider?: EnumOauthProviderFieldUpdateOperationsInput | $Enums.OauthProvider
    providerUserId?: StringFieldUpdateOperationsInput | string
    googleSub?: NullableStringFieldUpdateOperationsInput | string | null
    providerEmail?: StringFieldUpdateOperationsInput | string
    providerEmailVerified?: BoolFieldUpdateOperationsInput | boolean
    providerName?: NullableStringFieldUpdateOperationsInput | string | null
    linkedVia?: EnumOauthLinkMethodFieldUpdateOperationsInput | $Enums.OauthLinkMethod
    lastUsedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OauthIdentityUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    provider?: EnumOauthProviderFieldUpdateOperationsInput | $Enums.OauthProvider
    providerUserId?: StringFieldUpdateOperationsInput | string
    googleSub?: NullableStringFieldUpdateOperationsInput | string | null
    providerEmail?: StringFieldUpdateOperationsInput | string
    providerEmailVerified?: BoolFieldUpdateOperationsInput | boolean
    providerName?: NullableStringFieldUpdateOperationsInput | string | null
    linkedVia?: EnumOauthLinkMethodFieldUpdateOperationsInput | $Enums.OauthLinkMethod
    lastUsedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuthAuditLogCreateInput = {
    id?: string
    emailAttempted?: string | null
    eventType: $Enums.SecurityEventType
    flowIntent?: $Enums.AuthFlowIntent | null
    nginxRequestId?: string | null
    clientIp: string
    deviceFingerprintHash?: string | null
    userAgent?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    user?: IdentifierCreateNestedOneWithoutAuthAuditLogsInput
  }

  export type AuthAuditLogUncheckedCreateInput = {
    id?: string
    userId?: string | null
    emailAttempted?: string | null
    eventType: $Enums.SecurityEventType
    flowIntent?: $Enums.AuthFlowIntent | null
    nginxRequestId?: string | null
    clientIp: string
    deviceFingerprintHash?: string | null
    userAgent?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AuthAuditLogUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    emailAttempted?: NullableStringFieldUpdateOperationsInput | string | null
    eventType?: EnumSecurityEventTypeFieldUpdateOperationsInput | $Enums.SecurityEventType
    flowIntent?: NullableEnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent | null
    nginxRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: IdentifierUpdateOneWithoutAuthAuditLogsNestedInput
  }

  export type AuthAuditLogUncheckedUpdateInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    emailAttempted?: NullableStringFieldUpdateOperationsInput | string | null
    eventType?: EnumSecurityEventTypeFieldUpdateOperationsInput | $Enums.SecurityEventType
    flowIntent?: NullableEnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent | null
    nginxRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuthAuditLogCreateManyInput = {
    id?: string
    userId?: string | null
    emailAttempted?: string | null
    eventType: $Enums.SecurityEventType
    flowIntent?: $Enums.AuthFlowIntent | null
    nginxRequestId?: string | null
    clientIp: string
    deviceFingerprintHash?: string | null
    userAgent?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AuthAuditLogUpdateManyMutationInput = {
    id?: StringFieldUpdateOperationsInput | string
    emailAttempted?: NullableStringFieldUpdateOperationsInput | string | null
    eventType?: EnumSecurityEventTypeFieldUpdateOperationsInput | $Enums.SecurityEventType
    flowIntent?: NullableEnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent | null
    nginxRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuthAuditLogUncheckedUpdateManyInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    emailAttempted?: NullableStringFieldUpdateOperationsInput | string | null
    eventType?: EnumSecurityEventTypeFieldUpdateOperationsInput | $Enums.SecurityEventType
    flowIntent?: NullableEnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent | null
    nginxRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type EnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type EnumAuthAccountStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthAccountStatus | EnumAuthAccountStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AuthAccountStatus[] | ListEnumAuthAccountStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AuthAccountStatus[] | ListEnumAuthAccountStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAuthAccountStatusFilter<$PrismaModel> | $Enums.AuthAccountStatus
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type SignupRiskEvaluationListRelationFilter = {
    every?: SignupRiskEvaluationWhereInput
    some?: SignupRiskEvaluationWhereInput
    none?: SignupRiskEvaluationWhereInput
  }

  export type OtpChallengeListRelationFilter = {
    every?: OtpChallengeWhereInput
    some?: OtpChallengeWhereInput
    none?: OtpChallengeWhereInput
  }

  export type TrustedDeviceListRelationFilter = {
    every?: TrustedDeviceWhereInput
    some?: TrustedDeviceWhereInput
    none?: TrustedDeviceWhereInput
  }

  export type UserSessionListRelationFilter = {
    every?: UserSessionWhereInput
    some?: UserSessionWhereInput
    none?: UserSessionWhereInput
  }

  export type RefreshTokenListRelationFilter = {
    every?: RefreshTokenWhereInput
    some?: RefreshTokenWhereInput
    none?: RefreshTokenWhereInput
  }

  export type OauthIdentityListRelationFilter = {
    every?: OauthIdentityWhereInput
    some?: OauthIdentityWhereInput
    none?: OauthIdentityWhereInput
  }

  export type AuthAuditLogListRelationFilter = {
    every?: AuthAuditLogWhereInput
    some?: AuthAuditLogWhereInput
    none?: AuthAuditLogWhereInput
  }

  export type PasswordResetTokenListRelationFilter = {
    every?: PasswordResetTokenWhereInput
    some?: PasswordResetTokenWhereInput
    none?: PasswordResetTokenWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type SignupRiskEvaluationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type OtpChallengeOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TrustedDeviceOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type UserSessionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RefreshTokenOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type OauthIdentityOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AuthAuditLogOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type PasswordResetTokenOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type IdentifierCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    image?: SortOrder
    role?: SortOrder
    isVerified?: SortOrder
    emailVerifiedAt?: SortOrder
    phoneNumber?: SortOrder
    phoneVerifiedAt?: SortOrder
    accountStatus?: SortOrder
    passwordChangedAt?: SortOrder
    suspendedAt?: SortOrder
    suspensionReason?: SortOrder
    blockedAt?: SortOrder
    blockedReason?: SortOrder
    deletedAt?: SortOrder
    mfaFailedAttempts?: SortOrder
    mfaLastFailedAt?: SortOrder
    mfaLockedUntil?: SortOrder
    lastLoginAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type IdentifierAvgOrderByAggregateInput = {
    mfaFailedAttempts?: SortOrder
  }

  export type IdentifierMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    image?: SortOrder
    role?: SortOrder
    isVerified?: SortOrder
    emailVerifiedAt?: SortOrder
    phoneNumber?: SortOrder
    phoneVerifiedAt?: SortOrder
    accountStatus?: SortOrder
    passwordChangedAt?: SortOrder
    suspendedAt?: SortOrder
    suspensionReason?: SortOrder
    blockedAt?: SortOrder
    blockedReason?: SortOrder
    deletedAt?: SortOrder
    mfaFailedAttempts?: SortOrder
    mfaLastFailedAt?: SortOrder
    mfaLockedUntil?: SortOrder
    lastLoginAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type IdentifierMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    email?: SortOrder
    password?: SortOrder
    image?: SortOrder
    role?: SortOrder
    isVerified?: SortOrder
    emailVerifiedAt?: SortOrder
    phoneNumber?: SortOrder
    phoneVerifiedAt?: SortOrder
    accountStatus?: SortOrder
    passwordChangedAt?: SortOrder
    suspendedAt?: SortOrder
    suspensionReason?: SortOrder
    blockedAt?: SortOrder
    blockedReason?: SortOrder
    deletedAt?: SortOrder
    mfaFailedAttempts?: SortOrder
    mfaLastFailedAt?: SortOrder
    mfaLockedUntil?: SortOrder
    lastLoginAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type IdentifierSumOrderByAggregateInput = {
    mfaFailedAttempts?: SortOrder
  }

  export type UuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type EnumAuthAccountStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthAccountStatus | EnumAuthAccountStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AuthAccountStatus[] | ListEnumAuthAccountStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AuthAccountStatus[] | ListEnumAuthAccountStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAuthAccountStatusWithAggregatesFilter<$PrismaModel> | $Enums.AuthAccountStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAuthAccountStatusFilter<$PrismaModel>
    _max?: NestedEnumAuthAccountStatusFilter<$PrismaModel>
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type UuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type EnumAuthFlowIntentFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthFlowIntent | EnumAuthFlowIntentFieldRefInput<$PrismaModel>
    in?: $Enums.AuthFlowIntent[] | ListEnumAuthFlowIntentFieldRefInput<$PrismaModel>
    notIn?: $Enums.AuthFlowIntent[] | ListEnumAuthFlowIntentFieldRefInput<$PrismaModel>
    not?: NestedEnumAuthFlowIntentFilter<$PrismaModel> | $Enums.AuthFlowIntent
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type StringNullableListFilter<$PrismaModel = never> = {
    equals?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    has?: string | StringFieldRefInput<$PrismaModel> | null
    hasEvery?: string[] | ListStringFieldRefInput<$PrismaModel>
    hasSome?: string[] | ListStringFieldRefInput<$PrismaModel>
    isEmpty?: boolean
  }

  export type EnumWafSecurityActionFilter<$PrismaModel = never> = {
    equals?: $Enums.WafSecurityAction | EnumWafSecurityActionFieldRefInput<$PrismaModel>
    in?: $Enums.WafSecurityAction[] | ListEnumWafSecurityActionFieldRefInput<$PrismaModel>
    notIn?: $Enums.WafSecurityAction[] | ListEnumWafSecurityActionFieldRefInput<$PrismaModel>
    not?: NestedEnumWafSecurityActionFilter<$PrismaModel> | $Enums.WafSecurityAction
  }

  export type EnumWafChallengeTypeNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.WafChallengeType | EnumWafChallengeTypeFieldRefInput<$PrismaModel> | null
    in?: $Enums.WafChallengeType[] | ListEnumWafChallengeTypeFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.WafChallengeType[] | ListEnumWafChallengeTypeFieldRefInput<$PrismaModel> | null
    not?: NestedEnumWafChallengeTypeNullableFilter<$PrismaModel> | $Enums.WafChallengeType | null
  }

  export type EnumWafChallengeStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.WafChallengeStatus | EnumWafChallengeStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WafChallengeStatus[] | ListEnumWafChallengeStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WafChallengeStatus[] | ListEnumWafChallengeStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWafChallengeStatusFilter<$PrismaModel> | $Enums.WafChallengeStatus
  }

  export type EnumNginxLimitStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.NginxLimitStatus | EnumNginxLimitStatusFieldRefInput<$PrismaModel>
    in?: $Enums.NginxLimitStatus[] | ListEnumNginxLimitStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.NginxLimitStatus[] | ListEnumNginxLimitStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumNginxLimitStatusFilter<$PrismaModel> | $Enums.NginxLimitStatus
  }

  export type EnumGatewayDecisionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.GatewayDecisionStatus | EnumGatewayDecisionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.GatewayDecisionStatus[] | ListEnumGatewayDecisionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.GatewayDecisionStatus[] | ListEnumGatewayDecisionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumGatewayDecisionStatusFilter<$PrismaModel> | $Enums.GatewayDecisionStatus
  }

  export type EnumGatewayPolicyStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.GatewayPolicyStatus | EnumGatewayPolicyStatusFieldRefInput<$PrismaModel>
    in?: $Enums.GatewayPolicyStatus[] | ListEnumGatewayPolicyStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.GatewayPolicyStatus[] | ListEnumGatewayPolicyStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumGatewayPolicyStatusFilter<$PrismaModel> | $Enums.GatewayPolicyStatus
  }

  export type EnumRiskDecisionFilter<$PrismaModel = never> = {
    equals?: $Enums.RiskDecision | EnumRiskDecisionFieldRefInput<$PrismaModel>
    in?: $Enums.RiskDecision[] | ListEnumRiskDecisionFieldRefInput<$PrismaModel>
    notIn?: $Enums.RiskDecision[] | ListEnumRiskDecisionFieldRefInput<$PrismaModel>
    not?: NestedEnumRiskDecisionFilter<$PrismaModel> | $Enums.RiskDecision
  }

  export type BoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
  }

  export type IdentifierNullableRelationFilter = {
    is?: IdentifierWhereInput | null
    isNot?: IdentifierWhereInput | null
  }

  export type OtpChallengeNullableRelationFilter = {
    is?: OtpChallengeWhereInput | null
    isNot?: OtpChallengeWhereInput | null
  }

  export type OauthPkceStateListRelationFilter = {
    every?: OauthPkceStateWhereInput
    some?: OauthPkceStateWhereInput
    none?: OauthPkceStateWhereInput
  }

  export type OauthPkceStateOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type SignupRiskEvaluationCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    emailNormalized?: SortOrder
    flowIntent?: SortOrder
    edgeRequestId?: SortOrder
    wafBotScore?: SortOrder
    wafBotSignals?: SortOrder
    wafIpReputation?: SortOrder
    wafSecurityAction?: SortOrder
    wafChallengeType?: SortOrder
    wafChallengeStatus?: SortOrder
    wafRateLimitTriggered?: SortOrder
    nginxRequestId?: SortOrder
    clientIp?: SortOrder
    peerIp?: SortOrder
    requestMethod?: SortOrder
    requestUri?: SortOrder
    connectionConcurrency?: SortOrder
    connectionLimitStatus?: SortOrder
    localRateLimitOutcome?: SortOrder
    gatewayRequestId?: SortOrder
    gatewayRateLimitStatus?: SortOrder
    gatewayPolicyStatus?: SortOrder
    upstreamService?: SortOrder
    deviceFingerprintHash?: SortOrder
    userAgent?: SortOrder
    coarseLocation?: SortOrder
    isDisposableEmail?: SortOrder
    isRateOrSubnetSurge?: SortOrder
    totalRiskScore?: SortOrder
    decision?: SortOrder
    riskOtpChallengeId?: SortOrder
    riskOtpPassed?: SortOrder
    createdAt?: SortOrder
  }

  export type SignupRiskEvaluationAvgOrderByAggregateInput = {
    wafBotScore?: SortOrder
    connectionConcurrency?: SortOrder
    totalRiskScore?: SortOrder
  }

  export type SignupRiskEvaluationMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    emailNormalized?: SortOrder
    flowIntent?: SortOrder
    edgeRequestId?: SortOrder
    wafBotScore?: SortOrder
    wafIpReputation?: SortOrder
    wafSecurityAction?: SortOrder
    wafChallengeType?: SortOrder
    wafChallengeStatus?: SortOrder
    wafRateLimitTriggered?: SortOrder
    nginxRequestId?: SortOrder
    clientIp?: SortOrder
    peerIp?: SortOrder
    requestMethod?: SortOrder
    requestUri?: SortOrder
    connectionConcurrency?: SortOrder
    connectionLimitStatus?: SortOrder
    localRateLimitOutcome?: SortOrder
    gatewayRequestId?: SortOrder
    gatewayRateLimitStatus?: SortOrder
    gatewayPolicyStatus?: SortOrder
    upstreamService?: SortOrder
    deviceFingerprintHash?: SortOrder
    userAgent?: SortOrder
    coarseLocation?: SortOrder
    isDisposableEmail?: SortOrder
    isRateOrSubnetSurge?: SortOrder
    totalRiskScore?: SortOrder
    decision?: SortOrder
    riskOtpChallengeId?: SortOrder
    riskOtpPassed?: SortOrder
    createdAt?: SortOrder
  }

  export type SignupRiskEvaluationMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    emailNormalized?: SortOrder
    flowIntent?: SortOrder
    edgeRequestId?: SortOrder
    wafBotScore?: SortOrder
    wafIpReputation?: SortOrder
    wafSecurityAction?: SortOrder
    wafChallengeType?: SortOrder
    wafChallengeStatus?: SortOrder
    wafRateLimitTriggered?: SortOrder
    nginxRequestId?: SortOrder
    clientIp?: SortOrder
    peerIp?: SortOrder
    requestMethod?: SortOrder
    requestUri?: SortOrder
    connectionConcurrency?: SortOrder
    connectionLimitStatus?: SortOrder
    localRateLimitOutcome?: SortOrder
    gatewayRequestId?: SortOrder
    gatewayRateLimitStatus?: SortOrder
    gatewayPolicyStatus?: SortOrder
    upstreamService?: SortOrder
    deviceFingerprintHash?: SortOrder
    userAgent?: SortOrder
    coarseLocation?: SortOrder
    isDisposableEmail?: SortOrder
    isRateOrSubnetSurge?: SortOrder
    totalRiskScore?: SortOrder
    decision?: SortOrder
    riskOtpChallengeId?: SortOrder
    riskOtpPassed?: SortOrder
    createdAt?: SortOrder
  }

  export type SignupRiskEvaluationSumOrderByAggregateInput = {
    wafBotScore?: SortOrder
    connectionConcurrency?: SortOrder
    totalRiskScore?: SortOrder
  }

  export type UuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type EnumAuthFlowIntentWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthFlowIntent | EnumAuthFlowIntentFieldRefInput<$PrismaModel>
    in?: $Enums.AuthFlowIntent[] | ListEnumAuthFlowIntentFieldRefInput<$PrismaModel>
    notIn?: $Enums.AuthFlowIntent[] | ListEnumAuthFlowIntentFieldRefInput<$PrismaModel>
    not?: NestedEnumAuthFlowIntentWithAggregatesFilter<$PrismaModel> | $Enums.AuthFlowIntent
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAuthFlowIntentFilter<$PrismaModel>
    _max?: NestedEnumAuthFlowIntentFilter<$PrismaModel>
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type EnumWafSecurityActionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WafSecurityAction | EnumWafSecurityActionFieldRefInput<$PrismaModel>
    in?: $Enums.WafSecurityAction[] | ListEnumWafSecurityActionFieldRefInput<$PrismaModel>
    notIn?: $Enums.WafSecurityAction[] | ListEnumWafSecurityActionFieldRefInput<$PrismaModel>
    not?: NestedEnumWafSecurityActionWithAggregatesFilter<$PrismaModel> | $Enums.WafSecurityAction
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWafSecurityActionFilter<$PrismaModel>
    _max?: NestedEnumWafSecurityActionFilter<$PrismaModel>
  }

  export type EnumWafChallengeTypeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WafChallengeType | EnumWafChallengeTypeFieldRefInput<$PrismaModel> | null
    in?: $Enums.WafChallengeType[] | ListEnumWafChallengeTypeFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.WafChallengeType[] | ListEnumWafChallengeTypeFieldRefInput<$PrismaModel> | null
    not?: NestedEnumWafChallengeTypeNullableWithAggregatesFilter<$PrismaModel> | $Enums.WafChallengeType | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumWafChallengeTypeNullableFilter<$PrismaModel>
    _max?: NestedEnumWafChallengeTypeNullableFilter<$PrismaModel>
  }

  export type EnumWafChallengeStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WafChallengeStatus | EnumWafChallengeStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WafChallengeStatus[] | ListEnumWafChallengeStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WafChallengeStatus[] | ListEnumWafChallengeStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWafChallengeStatusWithAggregatesFilter<$PrismaModel> | $Enums.WafChallengeStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWafChallengeStatusFilter<$PrismaModel>
    _max?: NestedEnumWafChallengeStatusFilter<$PrismaModel>
  }

  export type EnumNginxLimitStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.NginxLimitStatus | EnumNginxLimitStatusFieldRefInput<$PrismaModel>
    in?: $Enums.NginxLimitStatus[] | ListEnumNginxLimitStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.NginxLimitStatus[] | ListEnumNginxLimitStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumNginxLimitStatusWithAggregatesFilter<$PrismaModel> | $Enums.NginxLimitStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumNginxLimitStatusFilter<$PrismaModel>
    _max?: NestedEnumNginxLimitStatusFilter<$PrismaModel>
  }

  export type EnumGatewayDecisionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.GatewayDecisionStatus | EnumGatewayDecisionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.GatewayDecisionStatus[] | ListEnumGatewayDecisionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.GatewayDecisionStatus[] | ListEnumGatewayDecisionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumGatewayDecisionStatusWithAggregatesFilter<$PrismaModel> | $Enums.GatewayDecisionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumGatewayDecisionStatusFilter<$PrismaModel>
    _max?: NestedEnumGatewayDecisionStatusFilter<$PrismaModel>
  }

  export type EnumGatewayPolicyStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.GatewayPolicyStatus | EnumGatewayPolicyStatusFieldRefInput<$PrismaModel>
    in?: $Enums.GatewayPolicyStatus[] | ListEnumGatewayPolicyStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.GatewayPolicyStatus[] | ListEnumGatewayPolicyStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumGatewayPolicyStatusWithAggregatesFilter<$PrismaModel> | $Enums.GatewayPolicyStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumGatewayPolicyStatusFilter<$PrismaModel>
    _max?: NestedEnumGatewayPolicyStatusFilter<$PrismaModel>
  }

  export type EnumRiskDecisionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RiskDecision | EnumRiskDecisionFieldRefInput<$PrismaModel>
    in?: $Enums.RiskDecision[] | ListEnumRiskDecisionFieldRefInput<$PrismaModel>
    notIn?: $Enums.RiskDecision[] | ListEnumRiskDecisionFieldRefInput<$PrismaModel>
    not?: NestedEnumRiskDecisionWithAggregatesFilter<$PrismaModel> | $Enums.RiskDecision
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRiskDecisionFilter<$PrismaModel>
    _max?: NestedEnumRiskDecisionFilter<$PrismaModel>
  }

  export type BoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
  }

  export type EnumOtpPurposeFilter<$PrismaModel = never> = {
    equals?: $Enums.OtpPurpose | EnumOtpPurposeFieldRefInput<$PrismaModel>
    in?: $Enums.OtpPurpose[] | ListEnumOtpPurposeFieldRefInput<$PrismaModel>
    notIn?: $Enums.OtpPurpose[] | ListEnumOtpPurposeFieldRefInput<$PrismaModel>
    not?: NestedEnumOtpPurposeFilter<$PrismaModel> | $Enums.OtpPurpose
  }

  export type EnumOtpOriginatingFlowFilter<$PrismaModel = never> = {
    equals?: $Enums.OtpOriginatingFlow | EnumOtpOriginatingFlowFieldRefInput<$PrismaModel>
    in?: $Enums.OtpOriginatingFlow[] | ListEnumOtpOriginatingFlowFieldRefInput<$PrismaModel>
    notIn?: $Enums.OtpOriginatingFlow[] | ListEnumOtpOriginatingFlowFieldRefInput<$PrismaModel>
    not?: NestedEnumOtpOriginatingFlowFilter<$PrismaModel> | $Enums.OtpOriginatingFlow
  }

  export type EnumOauthProviderNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.OauthProvider | EnumOauthProviderFieldRefInput<$PrismaModel> | null
    in?: $Enums.OauthProvider[] | ListEnumOauthProviderFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.OauthProvider[] | ListEnumOauthProviderFieldRefInput<$PrismaModel> | null
    not?: NestedEnumOauthProviderNullableFilter<$PrismaModel> | $Enums.OauthProvider | null
  }

  export type PasswordResetTokenNullableRelationFilter = {
    is?: PasswordResetTokenWhereInput | null
    isNot?: PasswordResetTokenWhereInput | null
  }

  export type OtpChallengeCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    emailNormalized?: SortOrder
    purpose?: SortOrder
    originatingFlow?: SortOrder
    originatingFlowIntent?: SortOrder
    otpHash?: SortOrder
    attempts?: SortOrder
    maxAttempts?: SortOrder
    isLocked?: SortOrder
    pendingOauthProvider?: SortOrder
    pendingOauthSub?: SortOrder
    pendingOauthName?: SortOrder
    requestIp?: SortOrder
    deviceFingerprintHash?: SortOrder
    expiresAt?: SortOrder
    usedAt?: SortOrder
    revokedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type OtpChallengeAvgOrderByAggregateInput = {
    attempts?: SortOrder
    maxAttempts?: SortOrder
  }

  export type OtpChallengeMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    emailNormalized?: SortOrder
    purpose?: SortOrder
    originatingFlow?: SortOrder
    originatingFlowIntent?: SortOrder
    otpHash?: SortOrder
    attempts?: SortOrder
    maxAttempts?: SortOrder
    isLocked?: SortOrder
    pendingOauthProvider?: SortOrder
    pendingOauthSub?: SortOrder
    pendingOauthName?: SortOrder
    requestIp?: SortOrder
    deviceFingerprintHash?: SortOrder
    expiresAt?: SortOrder
    usedAt?: SortOrder
    revokedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type OtpChallengeMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    emailNormalized?: SortOrder
    purpose?: SortOrder
    originatingFlow?: SortOrder
    originatingFlowIntent?: SortOrder
    otpHash?: SortOrder
    attempts?: SortOrder
    maxAttempts?: SortOrder
    isLocked?: SortOrder
    pendingOauthProvider?: SortOrder
    pendingOauthSub?: SortOrder
    pendingOauthName?: SortOrder
    requestIp?: SortOrder
    deviceFingerprintHash?: SortOrder
    expiresAt?: SortOrder
    usedAt?: SortOrder
    revokedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type OtpChallengeSumOrderByAggregateInput = {
    attempts?: SortOrder
    maxAttempts?: SortOrder
  }

  export type EnumOtpPurposeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OtpPurpose | EnumOtpPurposeFieldRefInput<$PrismaModel>
    in?: $Enums.OtpPurpose[] | ListEnumOtpPurposeFieldRefInput<$PrismaModel>
    notIn?: $Enums.OtpPurpose[] | ListEnumOtpPurposeFieldRefInput<$PrismaModel>
    not?: NestedEnumOtpPurposeWithAggregatesFilter<$PrismaModel> | $Enums.OtpPurpose
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOtpPurposeFilter<$PrismaModel>
    _max?: NestedEnumOtpPurposeFilter<$PrismaModel>
  }

  export type EnumOtpOriginatingFlowWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OtpOriginatingFlow | EnumOtpOriginatingFlowFieldRefInput<$PrismaModel>
    in?: $Enums.OtpOriginatingFlow[] | ListEnumOtpOriginatingFlowFieldRefInput<$PrismaModel>
    notIn?: $Enums.OtpOriginatingFlow[] | ListEnumOtpOriginatingFlowFieldRefInput<$PrismaModel>
    not?: NestedEnumOtpOriginatingFlowWithAggregatesFilter<$PrismaModel> | $Enums.OtpOriginatingFlow
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOtpOriginatingFlowFilter<$PrismaModel>
    _max?: NestedEnumOtpOriginatingFlowFilter<$PrismaModel>
  }

  export type EnumOauthProviderNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OauthProvider | EnumOauthProviderFieldRefInput<$PrismaModel> | null
    in?: $Enums.OauthProvider[] | ListEnumOauthProviderFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.OauthProvider[] | ListEnumOauthProviderFieldRefInput<$PrismaModel> | null
    not?: NestedEnumOauthProviderNullableWithAggregatesFilter<$PrismaModel> | $Enums.OauthProvider | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumOauthProviderNullableFilter<$PrismaModel>
    _max?: NestedEnumOauthProviderNullableFilter<$PrismaModel>
  }

  export type IdentifierRelationFilter = {
    is?: IdentifierWhereInput
    isNot?: IdentifierWhereInput
  }

  export type OtpChallengeRelationFilter = {
    is?: OtpChallengeWhereInput
    isNot?: OtpChallengeWhereInput
  }

  export type PasswordResetTokenCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    otpChallengeId?: SortOrder
    tokenHash?: SortOrder
    expiresAt?: SortOrder
    usedAt?: SortOrder
    revokedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type PasswordResetTokenMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    otpChallengeId?: SortOrder
    tokenHash?: SortOrder
    expiresAt?: SortOrder
    usedAt?: SortOrder
    revokedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type PasswordResetTokenMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    otpChallengeId?: SortOrder
    tokenHash?: SortOrder
    expiresAt?: SortOrder
    usedAt?: SortOrder
    revokedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type TrustedDeviceUserIdDeviceFingerprintHashCompoundUniqueInput = {
    userId: string
    deviceFingerprintHash: string
  }

  export type TrustedDeviceCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    deviceFingerprintHash?: SortOrder
    browser?: SortOrder
    os?: SortOrder
    userAgent?: SortOrder
    lastIp?: SortOrder
    coarseLocation?: SortOrder
    isInitialSignupDevice?: SortOrder
    isRevoked?: SortOrder
    lastSeenAt?: SortOrder
    trustedUntil?: SortOrder
    createdAt?: SortOrder
  }

  export type TrustedDeviceMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    deviceFingerprintHash?: SortOrder
    browser?: SortOrder
    os?: SortOrder
    userAgent?: SortOrder
    lastIp?: SortOrder
    coarseLocation?: SortOrder
    isInitialSignupDevice?: SortOrder
    isRevoked?: SortOrder
    lastSeenAt?: SortOrder
    trustedUntil?: SortOrder
    createdAt?: SortOrder
  }

  export type TrustedDeviceMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    deviceFingerprintHash?: SortOrder
    browser?: SortOrder
    os?: SortOrder
    userAgent?: SortOrder
    lastIp?: SortOrder
    coarseLocation?: SortOrder
    isInitialSignupDevice?: SortOrder
    isRevoked?: SortOrder
    lastSeenAt?: SortOrder
    trustedUntil?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumSessionRevokeReasonNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.SessionRevokeReason | EnumSessionRevokeReasonFieldRefInput<$PrismaModel> | null
    in?: $Enums.SessionRevokeReason[] | ListEnumSessionRevokeReasonFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.SessionRevokeReason[] | ListEnumSessionRevokeReasonFieldRefInput<$PrismaModel> | null
    not?: NestedEnumSessionRevokeReasonNullableFilter<$PrismaModel> | $Enums.SessionRevokeReason | null
  }

  export type TrustedDeviceNullableRelationFilter = {
    is?: TrustedDeviceWhereInput | null
    isNot?: TrustedDeviceWhereInput | null
  }

  export type UserSessionCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    trustedDeviceId?: SortOrder
    familyId?: SortOrder
    clientIp?: SortOrder
    deviceFingerprintHash?: SortOrder
    isActive?: SortOrder
    revokedAt?: SortOrder
    revokeReason?: SortOrder
    lastActiveAt?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type UserSessionMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    trustedDeviceId?: SortOrder
    familyId?: SortOrder
    clientIp?: SortOrder
    deviceFingerprintHash?: SortOrder
    isActive?: SortOrder
    revokedAt?: SortOrder
    revokeReason?: SortOrder
    lastActiveAt?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type UserSessionMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    trustedDeviceId?: SortOrder
    familyId?: SortOrder
    clientIp?: SortOrder
    deviceFingerprintHash?: SortOrder
    isActive?: SortOrder
    revokedAt?: SortOrder
    revokeReason?: SortOrder
    lastActiveAt?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumSessionRevokeReasonNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SessionRevokeReason | EnumSessionRevokeReasonFieldRefInput<$PrismaModel> | null
    in?: $Enums.SessionRevokeReason[] | ListEnumSessionRevokeReasonFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.SessionRevokeReason[] | ListEnumSessionRevokeReasonFieldRefInput<$PrismaModel> | null
    not?: NestedEnumSessionRevokeReasonNullableWithAggregatesFilter<$PrismaModel> | $Enums.SessionRevokeReason | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumSessionRevokeReasonNullableFilter<$PrismaModel>
    _max?: NestedEnumSessionRevokeReasonNullableFilter<$PrismaModel>
  }

  export type UserSessionRelationFilter = {
    is?: UserSessionWhereInput
    isNot?: UserSessionWhereInput
  }

  export type RefreshTokenNullableRelationFilter = {
    is?: RefreshTokenWhereInput | null
    isNot?: RefreshTokenWhereInput | null
  }

  export type RefreshTokenCountOrderByAggregateInput = {
    id?: SortOrder
    sessionId?: SortOrder
    userId?: SortOrder
    familyId?: SortOrder
    tokenHash?: SortOrder
    parentTokenId?: SortOrder
    isRevoked?: SortOrder
    usedAt?: SortOrder
    revokedAt?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type RefreshTokenMaxOrderByAggregateInput = {
    id?: SortOrder
    sessionId?: SortOrder
    userId?: SortOrder
    familyId?: SortOrder
    tokenHash?: SortOrder
    parentTokenId?: SortOrder
    isRevoked?: SortOrder
    usedAt?: SortOrder
    revokedAt?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type RefreshTokenMinOrderByAggregateInput = {
    id?: SortOrder
    sessionId?: SortOrder
    userId?: SortOrder
    familyId?: SortOrder
    tokenHash?: SortOrder
    parentTokenId?: SortOrder
    isRevoked?: SortOrder
    usedAt?: SortOrder
    revokedAt?: SortOrder
    expiresAt?: SortOrder
    createdAt?: SortOrder
  }

  export type SignupRiskEvaluationNullableRelationFilter = {
    is?: SignupRiskEvaluationWhereInput | null
    isNot?: SignupRiskEvaluationWhereInput | null
  }

  export type OauthPkceStateCountOrderByAggregateInput = {
    id?: SortOrder
    stateHash?: SortOrder
    codeVerifierEncrypted?: SortOrder
    codeChallenge?: SortOrder
    codeChallengeMethod?: SortOrder
    flowIntent?: SortOrder
    wasRiskChecked?: SortOrder
    riskEvaluationId?: SortOrder
    redirectUri?: SortOrder
    clientIp?: SortOrder
    deviceFingerprintHash?: SortOrder
    userAgent?: SortOrder
    expiresAt?: SortOrder
    consumedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type OauthPkceStateMaxOrderByAggregateInput = {
    id?: SortOrder
    stateHash?: SortOrder
    codeVerifierEncrypted?: SortOrder
    codeChallenge?: SortOrder
    codeChallengeMethod?: SortOrder
    flowIntent?: SortOrder
    wasRiskChecked?: SortOrder
    riskEvaluationId?: SortOrder
    redirectUri?: SortOrder
    clientIp?: SortOrder
    deviceFingerprintHash?: SortOrder
    userAgent?: SortOrder
    expiresAt?: SortOrder
    consumedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type OauthPkceStateMinOrderByAggregateInput = {
    id?: SortOrder
    stateHash?: SortOrder
    codeVerifierEncrypted?: SortOrder
    codeChallenge?: SortOrder
    codeChallengeMethod?: SortOrder
    flowIntent?: SortOrder
    wasRiskChecked?: SortOrder
    riskEvaluationId?: SortOrder
    redirectUri?: SortOrder
    clientIp?: SortOrder
    deviceFingerprintHash?: SortOrder
    userAgent?: SortOrder
    expiresAt?: SortOrder
    consumedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumOauthProviderFilter<$PrismaModel = never> = {
    equals?: $Enums.OauthProvider | EnumOauthProviderFieldRefInput<$PrismaModel>
    in?: $Enums.OauthProvider[] | ListEnumOauthProviderFieldRefInput<$PrismaModel>
    notIn?: $Enums.OauthProvider[] | ListEnumOauthProviderFieldRefInput<$PrismaModel>
    not?: NestedEnumOauthProviderFilter<$PrismaModel> | $Enums.OauthProvider
  }

  export type EnumOauthLinkMethodFilter<$PrismaModel = never> = {
    equals?: $Enums.OauthLinkMethod | EnumOauthLinkMethodFieldRefInput<$PrismaModel>
    in?: $Enums.OauthLinkMethod[] | ListEnumOauthLinkMethodFieldRefInput<$PrismaModel>
    notIn?: $Enums.OauthLinkMethod[] | ListEnumOauthLinkMethodFieldRefInput<$PrismaModel>
    not?: NestedEnumOauthLinkMethodFilter<$PrismaModel> | $Enums.OauthLinkMethod
  }

  export type OauthIdentityProviderProviderUserIdCompoundUniqueInput = {
    provider: $Enums.OauthProvider
    providerUserId: string
  }

  export type OauthIdentityUserIdProviderCompoundUniqueInput = {
    userId: string
    provider: $Enums.OauthProvider
  }

  export type OauthIdentityCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    provider?: SortOrder
    providerUserId?: SortOrder
    googleSub?: SortOrder
    providerEmail?: SortOrder
    providerEmailVerified?: SortOrder
    providerName?: SortOrder
    linkedVia?: SortOrder
    lastUsedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OauthIdentityMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    provider?: SortOrder
    providerUserId?: SortOrder
    googleSub?: SortOrder
    providerEmail?: SortOrder
    providerEmailVerified?: SortOrder
    providerName?: SortOrder
    linkedVia?: SortOrder
    lastUsedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type OauthIdentityMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    provider?: SortOrder
    providerUserId?: SortOrder
    googleSub?: SortOrder
    providerEmail?: SortOrder
    providerEmailVerified?: SortOrder
    providerName?: SortOrder
    linkedVia?: SortOrder
    lastUsedAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type EnumOauthProviderWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OauthProvider | EnumOauthProviderFieldRefInput<$PrismaModel>
    in?: $Enums.OauthProvider[] | ListEnumOauthProviderFieldRefInput<$PrismaModel>
    notIn?: $Enums.OauthProvider[] | ListEnumOauthProviderFieldRefInput<$PrismaModel>
    not?: NestedEnumOauthProviderWithAggregatesFilter<$PrismaModel> | $Enums.OauthProvider
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOauthProviderFilter<$PrismaModel>
    _max?: NestedEnumOauthProviderFilter<$PrismaModel>
  }

  export type EnumOauthLinkMethodWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OauthLinkMethod | EnumOauthLinkMethodFieldRefInput<$PrismaModel>
    in?: $Enums.OauthLinkMethod[] | ListEnumOauthLinkMethodFieldRefInput<$PrismaModel>
    notIn?: $Enums.OauthLinkMethod[] | ListEnumOauthLinkMethodFieldRefInput<$PrismaModel>
    not?: NestedEnumOauthLinkMethodWithAggregatesFilter<$PrismaModel> | $Enums.OauthLinkMethod
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOauthLinkMethodFilter<$PrismaModel>
    _max?: NestedEnumOauthLinkMethodFilter<$PrismaModel>
  }

  export type EnumSecurityEventTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.SecurityEventType | EnumSecurityEventTypeFieldRefInput<$PrismaModel>
    in?: $Enums.SecurityEventType[] | ListEnumSecurityEventTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.SecurityEventType[] | ListEnumSecurityEventTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumSecurityEventTypeFilter<$PrismaModel> | $Enums.SecurityEventType
  }

  export type EnumAuthFlowIntentNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthFlowIntent | EnumAuthFlowIntentFieldRefInput<$PrismaModel> | null
    in?: $Enums.AuthFlowIntent[] | ListEnumAuthFlowIntentFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.AuthFlowIntent[] | ListEnumAuthFlowIntentFieldRefInput<$PrismaModel> | null
    not?: NestedEnumAuthFlowIntentNullableFilter<$PrismaModel> | $Enums.AuthFlowIntent | null
  }
  export type JsonNullableFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type AuthAuditLogCountOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    emailAttempted?: SortOrder
    eventType?: SortOrder
    flowIntent?: SortOrder
    nginxRequestId?: SortOrder
    clientIp?: SortOrder
    deviceFingerprintHash?: SortOrder
    userAgent?: SortOrder
    metadata?: SortOrder
    createdAt?: SortOrder
  }

  export type AuthAuditLogMaxOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    emailAttempted?: SortOrder
    eventType?: SortOrder
    flowIntent?: SortOrder
    nginxRequestId?: SortOrder
    clientIp?: SortOrder
    deviceFingerprintHash?: SortOrder
    userAgent?: SortOrder
    createdAt?: SortOrder
  }

  export type AuthAuditLogMinOrderByAggregateInput = {
    id?: SortOrder
    userId?: SortOrder
    emailAttempted?: SortOrder
    eventType?: SortOrder
    flowIntent?: SortOrder
    nginxRequestId?: SortOrder
    clientIp?: SortOrder
    deviceFingerprintHash?: SortOrder
    userAgent?: SortOrder
    createdAt?: SortOrder
  }

  export type EnumSecurityEventTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SecurityEventType | EnumSecurityEventTypeFieldRefInput<$PrismaModel>
    in?: $Enums.SecurityEventType[] | ListEnumSecurityEventTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.SecurityEventType[] | ListEnumSecurityEventTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumSecurityEventTypeWithAggregatesFilter<$PrismaModel> | $Enums.SecurityEventType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSecurityEventTypeFilter<$PrismaModel>
    _max?: NestedEnumSecurityEventTypeFilter<$PrismaModel>
  }

  export type EnumAuthFlowIntentNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthFlowIntent | EnumAuthFlowIntentFieldRefInput<$PrismaModel> | null
    in?: $Enums.AuthFlowIntent[] | ListEnumAuthFlowIntentFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.AuthFlowIntent[] | ListEnumAuthFlowIntentFieldRefInput<$PrismaModel> | null
    not?: NestedEnumAuthFlowIntentNullableWithAggregatesFilter<$PrismaModel> | $Enums.AuthFlowIntent | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumAuthFlowIntentNullableFilter<$PrismaModel>
    _max?: NestedEnumAuthFlowIntentNullableFilter<$PrismaModel>
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type SignupRiskEvaluationCreateNestedManyWithoutUserInput = {
    create?: XOR<SignupRiskEvaluationCreateWithoutUserInput, SignupRiskEvaluationUncheckedCreateWithoutUserInput> | SignupRiskEvaluationCreateWithoutUserInput[] | SignupRiskEvaluationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SignupRiskEvaluationCreateOrConnectWithoutUserInput | SignupRiskEvaluationCreateOrConnectWithoutUserInput[]
    createMany?: SignupRiskEvaluationCreateManyUserInputEnvelope
    connect?: SignupRiskEvaluationWhereUniqueInput | SignupRiskEvaluationWhereUniqueInput[]
  }

  export type OtpChallengeCreateNestedManyWithoutUserInput = {
    create?: XOR<OtpChallengeCreateWithoutUserInput, OtpChallengeUncheckedCreateWithoutUserInput> | OtpChallengeCreateWithoutUserInput[] | OtpChallengeUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OtpChallengeCreateOrConnectWithoutUserInput | OtpChallengeCreateOrConnectWithoutUserInput[]
    createMany?: OtpChallengeCreateManyUserInputEnvelope
    connect?: OtpChallengeWhereUniqueInput | OtpChallengeWhereUniqueInput[]
  }

  export type TrustedDeviceCreateNestedManyWithoutUserInput = {
    create?: XOR<TrustedDeviceCreateWithoutUserInput, TrustedDeviceUncheckedCreateWithoutUserInput> | TrustedDeviceCreateWithoutUserInput[] | TrustedDeviceUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TrustedDeviceCreateOrConnectWithoutUserInput | TrustedDeviceCreateOrConnectWithoutUserInput[]
    createMany?: TrustedDeviceCreateManyUserInputEnvelope
    connect?: TrustedDeviceWhereUniqueInput | TrustedDeviceWhereUniqueInput[]
  }

  export type UserSessionCreateNestedManyWithoutUserInput = {
    create?: XOR<UserSessionCreateWithoutUserInput, UserSessionUncheckedCreateWithoutUserInput> | UserSessionCreateWithoutUserInput[] | UserSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: UserSessionCreateOrConnectWithoutUserInput | UserSessionCreateOrConnectWithoutUserInput[]
    createMany?: UserSessionCreateManyUserInputEnvelope
    connect?: UserSessionWhereUniqueInput | UserSessionWhereUniqueInput[]
  }

  export type RefreshTokenCreateNestedManyWithoutUserInput = {
    create?: XOR<RefreshTokenCreateWithoutUserInput, RefreshTokenUncheckedCreateWithoutUserInput> | RefreshTokenCreateWithoutUserInput[] | RefreshTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutUserInput | RefreshTokenCreateOrConnectWithoutUserInput[]
    createMany?: RefreshTokenCreateManyUserInputEnvelope
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
  }

  export type OauthIdentityCreateNestedManyWithoutUserInput = {
    create?: XOR<OauthIdentityCreateWithoutUserInput, OauthIdentityUncheckedCreateWithoutUserInput> | OauthIdentityCreateWithoutUserInput[] | OauthIdentityUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OauthIdentityCreateOrConnectWithoutUserInput | OauthIdentityCreateOrConnectWithoutUserInput[]
    createMany?: OauthIdentityCreateManyUserInputEnvelope
    connect?: OauthIdentityWhereUniqueInput | OauthIdentityWhereUniqueInput[]
  }

  export type AuthAuditLogCreateNestedManyWithoutUserInput = {
    create?: XOR<AuthAuditLogCreateWithoutUserInput, AuthAuditLogUncheckedCreateWithoutUserInput> | AuthAuditLogCreateWithoutUserInput[] | AuthAuditLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuthAuditLogCreateOrConnectWithoutUserInput | AuthAuditLogCreateOrConnectWithoutUserInput[]
    createMany?: AuthAuditLogCreateManyUserInputEnvelope
    connect?: AuthAuditLogWhereUniqueInput | AuthAuditLogWhereUniqueInput[]
  }

  export type PasswordResetTokenCreateNestedManyWithoutUserInput = {
    create?: XOR<PasswordResetTokenCreateWithoutUserInput, PasswordResetTokenUncheckedCreateWithoutUserInput> | PasswordResetTokenCreateWithoutUserInput[] | PasswordResetTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PasswordResetTokenCreateOrConnectWithoutUserInput | PasswordResetTokenCreateOrConnectWithoutUserInput[]
    createMany?: PasswordResetTokenCreateManyUserInputEnvelope
    connect?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
  }

  export type SignupRiskEvaluationUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<SignupRiskEvaluationCreateWithoutUserInput, SignupRiskEvaluationUncheckedCreateWithoutUserInput> | SignupRiskEvaluationCreateWithoutUserInput[] | SignupRiskEvaluationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SignupRiskEvaluationCreateOrConnectWithoutUserInput | SignupRiskEvaluationCreateOrConnectWithoutUserInput[]
    createMany?: SignupRiskEvaluationCreateManyUserInputEnvelope
    connect?: SignupRiskEvaluationWhereUniqueInput | SignupRiskEvaluationWhereUniqueInput[]
  }

  export type OtpChallengeUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<OtpChallengeCreateWithoutUserInput, OtpChallengeUncheckedCreateWithoutUserInput> | OtpChallengeCreateWithoutUserInput[] | OtpChallengeUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OtpChallengeCreateOrConnectWithoutUserInput | OtpChallengeCreateOrConnectWithoutUserInput[]
    createMany?: OtpChallengeCreateManyUserInputEnvelope
    connect?: OtpChallengeWhereUniqueInput | OtpChallengeWhereUniqueInput[]
  }

  export type TrustedDeviceUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<TrustedDeviceCreateWithoutUserInput, TrustedDeviceUncheckedCreateWithoutUserInput> | TrustedDeviceCreateWithoutUserInput[] | TrustedDeviceUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TrustedDeviceCreateOrConnectWithoutUserInput | TrustedDeviceCreateOrConnectWithoutUserInput[]
    createMany?: TrustedDeviceCreateManyUserInputEnvelope
    connect?: TrustedDeviceWhereUniqueInput | TrustedDeviceWhereUniqueInput[]
  }

  export type UserSessionUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<UserSessionCreateWithoutUserInput, UserSessionUncheckedCreateWithoutUserInput> | UserSessionCreateWithoutUserInput[] | UserSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: UserSessionCreateOrConnectWithoutUserInput | UserSessionCreateOrConnectWithoutUserInput[]
    createMany?: UserSessionCreateManyUserInputEnvelope
    connect?: UserSessionWhereUniqueInput | UserSessionWhereUniqueInput[]
  }

  export type RefreshTokenUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<RefreshTokenCreateWithoutUserInput, RefreshTokenUncheckedCreateWithoutUserInput> | RefreshTokenCreateWithoutUserInput[] | RefreshTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutUserInput | RefreshTokenCreateOrConnectWithoutUserInput[]
    createMany?: RefreshTokenCreateManyUserInputEnvelope
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
  }

  export type OauthIdentityUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<OauthIdentityCreateWithoutUserInput, OauthIdentityUncheckedCreateWithoutUserInput> | OauthIdentityCreateWithoutUserInput[] | OauthIdentityUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OauthIdentityCreateOrConnectWithoutUserInput | OauthIdentityCreateOrConnectWithoutUserInput[]
    createMany?: OauthIdentityCreateManyUserInputEnvelope
    connect?: OauthIdentityWhereUniqueInput | OauthIdentityWhereUniqueInput[]
  }

  export type AuthAuditLogUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<AuthAuditLogCreateWithoutUserInput, AuthAuditLogUncheckedCreateWithoutUserInput> | AuthAuditLogCreateWithoutUserInput[] | AuthAuditLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuthAuditLogCreateOrConnectWithoutUserInput | AuthAuditLogCreateOrConnectWithoutUserInput[]
    createMany?: AuthAuditLogCreateManyUserInputEnvelope
    connect?: AuthAuditLogWhereUniqueInput | AuthAuditLogWhereUniqueInput[]
  }

  export type PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput = {
    create?: XOR<PasswordResetTokenCreateWithoutUserInput, PasswordResetTokenUncheckedCreateWithoutUserInput> | PasswordResetTokenCreateWithoutUserInput[] | PasswordResetTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PasswordResetTokenCreateOrConnectWithoutUserInput | PasswordResetTokenCreateOrConnectWithoutUserInput[]
    createMany?: PasswordResetTokenCreateManyUserInputEnvelope
    connect?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type EnumUserRoleFieldUpdateOperationsInput = {
    set?: $Enums.UserRole
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type EnumAuthAccountStatusFieldUpdateOperationsInput = {
    set?: $Enums.AuthAccountStatus
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type SignupRiskEvaluationUpdateManyWithoutUserNestedInput = {
    create?: XOR<SignupRiskEvaluationCreateWithoutUserInput, SignupRiskEvaluationUncheckedCreateWithoutUserInput> | SignupRiskEvaluationCreateWithoutUserInput[] | SignupRiskEvaluationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SignupRiskEvaluationCreateOrConnectWithoutUserInput | SignupRiskEvaluationCreateOrConnectWithoutUserInput[]
    upsert?: SignupRiskEvaluationUpsertWithWhereUniqueWithoutUserInput | SignupRiskEvaluationUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SignupRiskEvaluationCreateManyUserInputEnvelope
    set?: SignupRiskEvaluationWhereUniqueInput | SignupRiskEvaluationWhereUniqueInput[]
    disconnect?: SignupRiskEvaluationWhereUniqueInput | SignupRiskEvaluationWhereUniqueInput[]
    delete?: SignupRiskEvaluationWhereUniqueInput | SignupRiskEvaluationWhereUniqueInput[]
    connect?: SignupRiskEvaluationWhereUniqueInput | SignupRiskEvaluationWhereUniqueInput[]
    update?: SignupRiskEvaluationUpdateWithWhereUniqueWithoutUserInput | SignupRiskEvaluationUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SignupRiskEvaluationUpdateManyWithWhereWithoutUserInput | SignupRiskEvaluationUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SignupRiskEvaluationScalarWhereInput | SignupRiskEvaluationScalarWhereInput[]
  }

  export type OtpChallengeUpdateManyWithoutUserNestedInput = {
    create?: XOR<OtpChallengeCreateWithoutUserInput, OtpChallengeUncheckedCreateWithoutUserInput> | OtpChallengeCreateWithoutUserInput[] | OtpChallengeUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OtpChallengeCreateOrConnectWithoutUserInput | OtpChallengeCreateOrConnectWithoutUserInput[]
    upsert?: OtpChallengeUpsertWithWhereUniqueWithoutUserInput | OtpChallengeUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: OtpChallengeCreateManyUserInputEnvelope
    set?: OtpChallengeWhereUniqueInput | OtpChallengeWhereUniqueInput[]
    disconnect?: OtpChallengeWhereUniqueInput | OtpChallengeWhereUniqueInput[]
    delete?: OtpChallengeWhereUniqueInput | OtpChallengeWhereUniqueInput[]
    connect?: OtpChallengeWhereUniqueInput | OtpChallengeWhereUniqueInput[]
    update?: OtpChallengeUpdateWithWhereUniqueWithoutUserInput | OtpChallengeUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: OtpChallengeUpdateManyWithWhereWithoutUserInput | OtpChallengeUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: OtpChallengeScalarWhereInput | OtpChallengeScalarWhereInput[]
  }

  export type TrustedDeviceUpdateManyWithoutUserNestedInput = {
    create?: XOR<TrustedDeviceCreateWithoutUserInput, TrustedDeviceUncheckedCreateWithoutUserInput> | TrustedDeviceCreateWithoutUserInput[] | TrustedDeviceUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TrustedDeviceCreateOrConnectWithoutUserInput | TrustedDeviceCreateOrConnectWithoutUserInput[]
    upsert?: TrustedDeviceUpsertWithWhereUniqueWithoutUserInput | TrustedDeviceUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: TrustedDeviceCreateManyUserInputEnvelope
    set?: TrustedDeviceWhereUniqueInput | TrustedDeviceWhereUniqueInput[]
    disconnect?: TrustedDeviceWhereUniqueInput | TrustedDeviceWhereUniqueInput[]
    delete?: TrustedDeviceWhereUniqueInput | TrustedDeviceWhereUniqueInput[]
    connect?: TrustedDeviceWhereUniqueInput | TrustedDeviceWhereUniqueInput[]
    update?: TrustedDeviceUpdateWithWhereUniqueWithoutUserInput | TrustedDeviceUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: TrustedDeviceUpdateManyWithWhereWithoutUserInput | TrustedDeviceUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: TrustedDeviceScalarWhereInput | TrustedDeviceScalarWhereInput[]
  }

  export type UserSessionUpdateManyWithoutUserNestedInput = {
    create?: XOR<UserSessionCreateWithoutUserInput, UserSessionUncheckedCreateWithoutUserInput> | UserSessionCreateWithoutUserInput[] | UserSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: UserSessionCreateOrConnectWithoutUserInput | UserSessionCreateOrConnectWithoutUserInput[]
    upsert?: UserSessionUpsertWithWhereUniqueWithoutUserInput | UserSessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: UserSessionCreateManyUserInputEnvelope
    set?: UserSessionWhereUniqueInput | UserSessionWhereUniqueInput[]
    disconnect?: UserSessionWhereUniqueInput | UserSessionWhereUniqueInput[]
    delete?: UserSessionWhereUniqueInput | UserSessionWhereUniqueInput[]
    connect?: UserSessionWhereUniqueInput | UserSessionWhereUniqueInput[]
    update?: UserSessionUpdateWithWhereUniqueWithoutUserInput | UserSessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: UserSessionUpdateManyWithWhereWithoutUserInput | UserSessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: UserSessionScalarWhereInput | UserSessionScalarWhereInput[]
  }

  export type RefreshTokenUpdateManyWithoutUserNestedInput = {
    create?: XOR<RefreshTokenCreateWithoutUserInput, RefreshTokenUncheckedCreateWithoutUserInput> | RefreshTokenCreateWithoutUserInput[] | RefreshTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutUserInput | RefreshTokenCreateOrConnectWithoutUserInput[]
    upsert?: RefreshTokenUpsertWithWhereUniqueWithoutUserInput | RefreshTokenUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: RefreshTokenCreateManyUserInputEnvelope
    set?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    disconnect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    delete?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    update?: RefreshTokenUpdateWithWhereUniqueWithoutUserInput | RefreshTokenUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: RefreshTokenUpdateManyWithWhereWithoutUserInput | RefreshTokenUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: RefreshTokenScalarWhereInput | RefreshTokenScalarWhereInput[]
  }

  export type OauthIdentityUpdateManyWithoutUserNestedInput = {
    create?: XOR<OauthIdentityCreateWithoutUserInput, OauthIdentityUncheckedCreateWithoutUserInput> | OauthIdentityCreateWithoutUserInput[] | OauthIdentityUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OauthIdentityCreateOrConnectWithoutUserInput | OauthIdentityCreateOrConnectWithoutUserInput[]
    upsert?: OauthIdentityUpsertWithWhereUniqueWithoutUserInput | OauthIdentityUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: OauthIdentityCreateManyUserInputEnvelope
    set?: OauthIdentityWhereUniqueInput | OauthIdentityWhereUniqueInput[]
    disconnect?: OauthIdentityWhereUniqueInput | OauthIdentityWhereUniqueInput[]
    delete?: OauthIdentityWhereUniqueInput | OauthIdentityWhereUniqueInput[]
    connect?: OauthIdentityWhereUniqueInput | OauthIdentityWhereUniqueInput[]
    update?: OauthIdentityUpdateWithWhereUniqueWithoutUserInput | OauthIdentityUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: OauthIdentityUpdateManyWithWhereWithoutUserInput | OauthIdentityUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: OauthIdentityScalarWhereInput | OauthIdentityScalarWhereInput[]
  }

  export type AuthAuditLogUpdateManyWithoutUserNestedInput = {
    create?: XOR<AuthAuditLogCreateWithoutUserInput, AuthAuditLogUncheckedCreateWithoutUserInput> | AuthAuditLogCreateWithoutUserInput[] | AuthAuditLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuthAuditLogCreateOrConnectWithoutUserInput | AuthAuditLogCreateOrConnectWithoutUserInput[]
    upsert?: AuthAuditLogUpsertWithWhereUniqueWithoutUserInput | AuthAuditLogUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AuthAuditLogCreateManyUserInputEnvelope
    set?: AuthAuditLogWhereUniqueInput | AuthAuditLogWhereUniqueInput[]
    disconnect?: AuthAuditLogWhereUniqueInput | AuthAuditLogWhereUniqueInput[]
    delete?: AuthAuditLogWhereUniqueInput | AuthAuditLogWhereUniqueInput[]
    connect?: AuthAuditLogWhereUniqueInput | AuthAuditLogWhereUniqueInput[]
    update?: AuthAuditLogUpdateWithWhereUniqueWithoutUserInput | AuthAuditLogUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AuthAuditLogUpdateManyWithWhereWithoutUserInput | AuthAuditLogUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AuthAuditLogScalarWhereInput | AuthAuditLogScalarWhereInput[]
  }

  export type PasswordResetTokenUpdateManyWithoutUserNestedInput = {
    create?: XOR<PasswordResetTokenCreateWithoutUserInput, PasswordResetTokenUncheckedCreateWithoutUserInput> | PasswordResetTokenCreateWithoutUserInput[] | PasswordResetTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PasswordResetTokenCreateOrConnectWithoutUserInput | PasswordResetTokenCreateOrConnectWithoutUserInput[]
    upsert?: PasswordResetTokenUpsertWithWhereUniqueWithoutUserInput | PasswordResetTokenUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: PasswordResetTokenCreateManyUserInputEnvelope
    set?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    disconnect?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    delete?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    connect?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    update?: PasswordResetTokenUpdateWithWhereUniqueWithoutUserInput | PasswordResetTokenUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: PasswordResetTokenUpdateManyWithWhereWithoutUserInput | PasswordResetTokenUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: PasswordResetTokenScalarWhereInput | PasswordResetTokenScalarWhereInput[]
  }

  export type SignupRiskEvaluationUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<SignupRiskEvaluationCreateWithoutUserInput, SignupRiskEvaluationUncheckedCreateWithoutUserInput> | SignupRiskEvaluationCreateWithoutUserInput[] | SignupRiskEvaluationUncheckedCreateWithoutUserInput[]
    connectOrCreate?: SignupRiskEvaluationCreateOrConnectWithoutUserInput | SignupRiskEvaluationCreateOrConnectWithoutUserInput[]
    upsert?: SignupRiskEvaluationUpsertWithWhereUniqueWithoutUserInput | SignupRiskEvaluationUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: SignupRiskEvaluationCreateManyUserInputEnvelope
    set?: SignupRiskEvaluationWhereUniqueInput | SignupRiskEvaluationWhereUniqueInput[]
    disconnect?: SignupRiskEvaluationWhereUniqueInput | SignupRiskEvaluationWhereUniqueInput[]
    delete?: SignupRiskEvaluationWhereUniqueInput | SignupRiskEvaluationWhereUniqueInput[]
    connect?: SignupRiskEvaluationWhereUniqueInput | SignupRiskEvaluationWhereUniqueInput[]
    update?: SignupRiskEvaluationUpdateWithWhereUniqueWithoutUserInput | SignupRiskEvaluationUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: SignupRiskEvaluationUpdateManyWithWhereWithoutUserInput | SignupRiskEvaluationUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: SignupRiskEvaluationScalarWhereInput | SignupRiskEvaluationScalarWhereInput[]
  }

  export type OtpChallengeUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<OtpChallengeCreateWithoutUserInput, OtpChallengeUncheckedCreateWithoutUserInput> | OtpChallengeCreateWithoutUserInput[] | OtpChallengeUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OtpChallengeCreateOrConnectWithoutUserInput | OtpChallengeCreateOrConnectWithoutUserInput[]
    upsert?: OtpChallengeUpsertWithWhereUniqueWithoutUserInput | OtpChallengeUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: OtpChallengeCreateManyUserInputEnvelope
    set?: OtpChallengeWhereUniqueInput | OtpChallengeWhereUniqueInput[]
    disconnect?: OtpChallengeWhereUniqueInput | OtpChallengeWhereUniqueInput[]
    delete?: OtpChallengeWhereUniqueInput | OtpChallengeWhereUniqueInput[]
    connect?: OtpChallengeWhereUniqueInput | OtpChallengeWhereUniqueInput[]
    update?: OtpChallengeUpdateWithWhereUniqueWithoutUserInput | OtpChallengeUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: OtpChallengeUpdateManyWithWhereWithoutUserInput | OtpChallengeUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: OtpChallengeScalarWhereInput | OtpChallengeScalarWhereInput[]
  }

  export type TrustedDeviceUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<TrustedDeviceCreateWithoutUserInput, TrustedDeviceUncheckedCreateWithoutUserInput> | TrustedDeviceCreateWithoutUserInput[] | TrustedDeviceUncheckedCreateWithoutUserInput[]
    connectOrCreate?: TrustedDeviceCreateOrConnectWithoutUserInput | TrustedDeviceCreateOrConnectWithoutUserInput[]
    upsert?: TrustedDeviceUpsertWithWhereUniqueWithoutUserInput | TrustedDeviceUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: TrustedDeviceCreateManyUserInputEnvelope
    set?: TrustedDeviceWhereUniqueInput | TrustedDeviceWhereUniqueInput[]
    disconnect?: TrustedDeviceWhereUniqueInput | TrustedDeviceWhereUniqueInput[]
    delete?: TrustedDeviceWhereUniqueInput | TrustedDeviceWhereUniqueInput[]
    connect?: TrustedDeviceWhereUniqueInput | TrustedDeviceWhereUniqueInput[]
    update?: TrustedDeviceUpdateWithWhereUniqueWithoutUserInput | TrustedDeviceUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: TrustedDeviceUpdateManyWithWhereWithoutUserInput | TrustedDeviceUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: TrustedDeviceScalarWhereInput | TrustedDeviceScalarWhereInput[]
  }

  export type UserSessionUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<UserSessionCreateWithoutUserInput, UserSessionUncheckedCreateWithoutUserInput> | UserSessionCreateWithoutUserInput[] | UserSessionUncheckedCreateWithoutUserInput[]
    connectOrCreate?: UserSessionCreateOrConnectWithoutUserInput | UserSessionCreateOrConnectWithoutUserInput[]
    upsert?: UserSessionUpsertWithWhereUniqueWithoutUserInput | UserSessionUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: UserSessionCreateManyUserInputEnvelope
    set?: UserSessionWhereUniqueInput | UserSessionWhereUniqueInput[]
    disconnect?: UserSessionWhereUniqueInput | UserSessionWhereUniqueInput[]
    delete?: UserSessionWhereUniqueInput | UserSessionWhereUniqueInput[]
    connect?: UserSessionWhereUniqueInput | UserSessionWhereUniqueInput[]
    update?: UserSessionUpdateWithWhereUniqueWithoutUserInput | UserSessionUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: UserSessionUpdateManyWithWhereWithoutUserInput | UserSessionUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: UserSessionScalarWhereInput | UserSessionScalarWhereInput[]
  }

  export type RefreshTokenUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<RefreshTokenCreateWithoutUserInput, RefreshTokenUncheckedCreateWithoutUserInput> | RefreshTokenCreateWithoutUserInput[] | RefreshTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutUserInput | RefreshTokenCreateOrConnectWithoutUserInput[]
    upsert?: RefreshTokenUpsertWithWhereUniqueWithoutUserInput | RefreshTokenUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: RefreshTokenCreateManyUserInputEnvelope
    set?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    disconnect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    delete?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    update?: RefreshTokenUpdateWithWhereUniqueWithoutUserInput | RefreshTokenUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: RefreshTokenUpdateManyWithWhereWithoutUserInput | RefreshTokenUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: RefreshTokenScalarWhereInput | RefreshTokenScalarWhereInput[]
  }

  export type OauthIdentityUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<OauthIdentityCreateWithoutUserInput, OauthIdentityUncheckedCreateWithoutUserInput> | OauthIdentityCreateWithoutUserInput[] | OauthIdentityUncheckedCreateWithoutUserInput[]
    connectOrCreate?: OauthIdentityCreateOrConnectWithoutUserInput | OauthIdentityCreateOrConnectWithoutUserInput[]
    upsert?: OauthIdentityUpsertWithWhereUniqueWithoutUserInput | OauthIdentityUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: OauthIdentityCreateManyUserInputEnvelope
    set?: OauthIdentityWhereUniqueInput | OauthIdentityWhereUniqueInput[]
    disconnect?: OauthIdentityWhereUniqueInput | OauthIdentityWhereUniqueInput[]
    delete?: OauthIdentityWhereUniqueInput | OauthIdentityWhereUniqueInput[]
    connect?: OauthIdentityWhereUniqueInput | OauthIdentityWhereUniqueInput[]
    update?: OauthIdentityUpdateWithWhereUniqueWithoutUserInput | OauthIdentityUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: OauthIdentityUpdateManyWithWhereWithoutUserInput | OauthIdentityUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: OauthIdentityScalarWhereInput | OauthIdentityScalarWhereInput[]
  }

  export type AuthAuditLogUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<AuthAuditLogCreateWithoutUserInput, AuthAuditLogUncheckedCreateWithoutUserInput> | AuthAuditLogCreateWithoutUserInput[] | AuthAuditLogUncheckedCreateWithoutUserInput[]
    connectOrCreate?: AuthAuditLogCreateOrConnectWithoutUserInput | AuthAuditLogCreateOrConnectWithoutUserInput[]
    upsert?: AuthAuditLogUpsertWithWhereUniqueWithoutUserInput | AuthAuditLogUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: AuthAuditLogCreateManyUserInputEnvelope
    set?: AuthAuditLogWhereUniqueInput | AuthAuditLogWhereUniqueInput[]
    disconnect?: AuthAuditLogWhereUniqueInput | AuthAuditLogWhereUniqueInput[]
    delete?: AuthAuditLogWhereUniqueInput | AuthAuditLogWhereUniqueInput[]
    connect?: AuthAuditLogWhereUniqueInput | AuthAuditLogWhereUniqueInput[]
    update?: AuthAuditLogUpdateWithWhereUniqueWithoutUserInput | AuthAuditLogUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: AuthAuditLogUpdateManyWithWhereWithoutUserInput | AuthAuditLogUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: AuthAuditLogScalarWhereInput | AuthAuditLogScalarWhereInput[]
  }

  export type PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput = {
    create?: XOR<PasswordResetTokenCreateWithoutUserInput, PasswordResetTokenUncheckedCreateWithoutUserInput> | PasswordResetTokenCreateWithoutUserInput[] | PasswordResetTokenUncheckedCreateWithoutUserInput[]
    connectOrCreate?: PasswordResetTokenCreateOrConnectWithoutUserInput | PasswordResetTokenCreateOrConnectWithoutUserInput[]
    upsert?: PasswordResetTokenUpsertWithWhereUniqueWithoutUserInput | PasswordResetTokenUpsertWithWhereUniqueWithoutUserInput[]
    createMany?: PasswordResetTokenCreateManyUserInputEnvelope
    set?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    disconnect?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    delete?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    connect?: PasswordResetTokenWhereUniqueInput | PasswordResetTokenWhereUniqueInput[]
    update?: PasswordResetTokenUpdateWithWhereUniqueWithoutUserInput | PasswordResetTokenUpdateWithWhereUniqueWithoutUserInput[]
    updateMany?: PasswordResetTokenUpdateManyWithWhereWithoutUserInput | PasswordResetTokenUpdateManyWithWhereWithoutUserInput[]
    deleteMany?: PasswordResetTokenScalarWhereInput | PasswordResetTokenScalarWhereInput[]
  }

  export type SignupRiskEvaluationCreatewafBotSignalsInput = {
    set: string[]
  }

  export type IdentifierCreateNestedOneWithoutSignupRiskEvaluationsInput = {
    create?: XOR<IdentifierCreateWithoutSignupRiskEvaluationsInput, IdentifierUncheckedCreateWithoutSignupRiskEvaluationsInput>
    connectOrCreate?: IdentifierCreateOrConnectWithoutSignupRiskEvaluationsInput
    connect?: IdentifierWhereUniqueInput
  }

  export type OtpChallengeCreateNestedOneWithoutRiskEvaluationsInput = {
    create?: XOR<OtpChallengeCreateWithoutRiskEvaluationsInput, OtpChallengeUncheckedCreateWithoutRiskEvaluationsInput>
    connectOrCreate?: OtpChallengeCreateOrConnectWithoutRiskEvaluationsInput
    connect?: OtpChallengeWhereUniqueInput
  }

  export type OauthPkceStateCreateNestedManyWithoutRiskEvaluationInput = {
    create?: XOR<OauthPkceStateCreateWithoutRiskEvaluationInput, OauthPkceStateUncheckedCreateWithoutRiskEvaluationInput> | OauthPkceStateCreateWithoutRiskEvaluationInput[] | OauthPkceStateUncheckedCreateWithoutRiskEvaluationInput[]
    connectOrCreate?: OauthPkceStateCreateOrConnectWithoutRiskEvaluationInput | OauthPkceStateCreateOrConnectWithoutRiskEvaluationInput[]
    createMany?: OauthPkceStateCreateManyRiskEvaluationInputEnvelope
    connect?: OauthPkceStateWhereUniqueInput | OauthPkceStateWhereUniqueInput[]
  }

  export type OauthPkceStateUncheckedCreateNestedManyWithoutRiskEvaluationInput = {
    create?: XOR<OauthPkceStateCreateWithoutRiskEvaluationInput, OauthPkceStateUncheckedCreateWithoutRiskEvaluationInput> | OauthPkceStateCreateWithoutRiskEvaluationInput[] | OauthPkceStateUncheckedCreateWithoutRiskEvaluationInput[]
    connectOrCreate?: OauthPkceStateCreateOrConnectWithoutRiskEvaluationInput | OauthPkceStateCreateOrConnectWithoutRiskEvaluationInput[]
    createMany?: OauthPkceStateCreateManyRiskEvaluationInputEnvelope
    connect?: OauthPkceStateWhereUniqueInput | OauthPkceStateWhereUniqueInput[]
  }

  export type EnumAuthFlowIntentFieldUpdateOperationsInput = {
    set?: $Enums.AuthFlowIntent
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type SignupRiskEvaluationUpdatewafBotSignalsInput = {
    set?: string[]
    push?: string | string[]
  }

  export type EnumWafSecurityActionFieldUpdateOperationsInput = {
    set?: $Enums.WafSecurityAction
  }

  export type NullableEnumWafChallengeTypeFieldUpdateOperationsInput = {
    set?: $Enums.WafChallengeType | null
  }

  export type EnumWafChallengeStatusFieldUpdateOperationsInput = {
    set?: $Enums.WafChallengeStatus
  }

  export type EnumNginxLimitStatusFieldUpdateOperationsInput = {
    set?: $Enums.NginxLimitStatus
  }

  export type EnumGatewayDecisionStatusFieldUpdateOperationsInput = {
    set?: $Enums.GatewayDecisionStatus
  }

  export type EnumGatewayPolicyStatusFieldUpdateOperationsInput = {
    set?: $Enums.GatewayPolicyStatus
  }

  export type EnumRiskDecisionFieldUpdateOperationsInput = {
    set?: $Enums.RiskDecision
  }

  export type NullableBoolFieldUpdateOperationsInput = {
    set?: boolean | null
  }

  export type IdentifierUpdateOneWithoutSignupRiskEvaluationsNestedInput = {
    create?: XOR<IdentifierCreateWithoutSignupRiskEvaluationsInput, IdentifierUncheckedCreateWithoutSignupRiskEvaluationsInput>
    connectOrCreate?: IdentifierCreateOrConnectWithoutSignupRiskEvaluationsInput
    upsert?: IdentifierUpsertWithoutSignupRiskEvaluationsInput
    disconnect?: IdentifierWhereInput | boolean
    delete?: IdentifierWhereInput | boolean
    connect?: IdentifierWhereUniqueInput
    update?: XOR<XOR<IdentifierUpdateToOneWithWhereWithoutSignupRiskEvaluationsInput, IdentifierUpdateWithoutSignupRiskEvaluationsInput>, IdentifierUncheckedUpdateWithoutSignupRiskEvaluationsInput>
  }

  export type OtpChallengeUpdateOneWithoutRiskEvaluationsNestedInput = {
    create?: XOR<OtpChallengeCreateWithoutRiskEvaluationsInput, OtpChallengeUncheckedCreateWithoutRiskEvaluationsInput>
    connectOrCreate?: OtpChallengeCreateOrConnectWithoutRiskEvaluationsInput
    upsert?: OtpChallengeUpsertWithoutRiskEvaluationsInput
    disconnect?: OtpChallengeWhereInput | boolean
    delete?: OtpChallengeWhereInput | boolean
    connect?: OtpChallengeWhereUniqueInput
    update?: XOR<XOR<OtpChallengeUpdateToOneWithWhereWithoutRiskEvaluationsInput, OtpChallengeUpdateWithoutRiskEvaluationsInput>, OtpChallengeUncheckedUpdateWithoutRiskEvaluationsInput>
  }

  export type OauthPkceStateUpdateManyWithoutRiskEvaluationNestedInput = {
    create?: XOR<OauthPkceStateCreateWithoutRiskEvaluationInput, OauthPkceStateUncheckedCreateWithoutRiskEvaluationInput> | OauthPkceStateCreateWithoutRiskEvaluationInput[] | OauthPkceStateUncheckedCreateWithoutRiskEvaluationInput[]
    connectOrCreate?: OauthPkceStateCreateOrConnectWithoutRiskEvaluationInput | OauthPkceStateCreateOrConnectWithoutRiskEvaluationInput[]
    upsert?: OauthPkceStateUpsertWithWhereUniqueWithoutRiskEvaluationInput | OauthPkceStateUpsertWithWhereUniqueWithoutRiskEvaluationInput[]
    createMany?: OauthPkceStateCreateManyRiskEvaluationInputEnvelope
    set?: OauthPkceStateWhereUniqueInput | OauthPkceStateWhereUniqueInput[]
    disconnect?: OauthPkceStateWhereUniqueInput | OauthPkceStateWhereUniqueInput[]
    delete?: OauthPkceStateWhereUniqueInput | OauthPkceStateWhereUniqueInput[]
    connect?: OauthPkceStateWhereUniqueInput | OauthPkceStateWhereUniqueInput[]
    update?: OauthPkceStateUpdateWithWhereUniqueWithoutRiskEvaluationInput | OauthPkceStateUpdateWithWhereUniqueWithoutRiskEvaluationInput[]
    updateMany?: OauthPkceStateUpdateManyWithWhereWithoutRiskEvaluationInput | OauthPkceStateUpdateManyWithWhereWithoutRiskEvaluationInput[]
    deleteMany?: OauthPkceStateScalarWhereInput | OauthPkceStateScalarWhereInput[]
  }

  export type OauthPkceStateUncheckedUpdateManyWithoutRiskEvaluationNestedInput = {
    create?: XOR<OauthPkceStateCreateWithoutRiskEvaluationInput, OauthPkceStateUncheckedCreateWithoutRiskEvaluationInput> | OauthPkceStateCreateWithoutRiskEvaluationInput[] | OauthPkceStateUncheckedCreateWithoutRiskEvaluationInput[]
    connectOrCreate?: OauthPkceStateCreateOrConnectWithoutRiskEvaluationInput | OauthPkceStateCreateOrConnectWithoutRiskEvaluationInput[]
    upsert?: OauthPkceStateUpsertWithWhereUniqueWithoutRiskEvaluationInput | OauthPkceStateUpsertWithWhereUniqueWithoutRiskEvaluationInput[]
    createMany?: OauthPkceStateCreateManyRiskEvaluationInputEnvelope
    set?: OauthPkceStateWhereUniqueInput | OauthPkceStateWhereUniqueInput[]
    disconnect?: OauthPkceStateWhereUniqueInput | OauthPkceStateWhereUniqueInput[]
    delete?: OauthPkceStateWhereUniqueInput | OauthPkceStateWhereUniqueInput[]
    connect?: OauthPkceStateWhereUniqueInput | OauthPkceStateWhereUniqueInput[]
    update?: OauthPkceStateUpdateWithWhereUniqueWithoutRiskEvaluationInput | OauthPkceStateUpdateWithWhereUniqueWithoutRiskEvaluationInput[]
    updateMany?: OauthPkceStateUpdateManyWithWhereWithoutRiskEvaluationInput | OauthPkceStateUpdateManyWithWhereWithoutRiskEvaluationInput[]
    deleteMany?: OauthPkceStateScalarWhereInput | OauthPkceStateScalarWhereInput[]
  }

  export type IdentifierCreateNestedOneWithoutOtpChallengesInput = {
    create?: XOR<IdentifierCreateWithoutOtpChallengesInput, IdentifierUncheckedCreateWithoutOtpChallengesInput>
    connectOrCreate?: IdentifierCreateOrConnectWithoutOtpChallengesInput
    connect?: IdentifierWhereUniqueInput
  }

  export type SignupRiskEvaluationCreateNestedManyWithoutRiskOtpChallengeInput = {
    create?: XOR<SignupRiskEvaluationCreateWithoutRiskOtpChallengeInput, SignupRiskEvaluationUncheckedCreateWithoutRiskOtpChallengeInput> | SignupRiskEvaluationCreateWithoutRiskOtpChallengeInput[] | SignupRiskEvaluationUncheckedCreateWithoutRiskOtpChallengeInput[]
    connectOrCreate?: SignupRiskEvaluationCreateOrConnectWithoutRiskOtpChallengeInput | SignupRiskEvaluationCreateOrConnectWithoutRiskOtpChallengeInput[]
    createMany?: SignupRiskEvaluationCreateManyRiskOtpChallengeInputEnvelope
    connect?: SignupRiskEvaluationWhereUniqueInput | SignupRiskEvaluationWhereUniqueInput[]
  }

  export type PasswordResetTokenCreateNestedOneWithoutOtpChallengeInput = {
    create?: XOR<PasswordResetTokenCreateWithoutOtpChallengeInput, PasswordResetTokenUncheckedCreateWithoutOtpChallengeInput>
    connectOrCreate?: PasswordResetTokenCreateOrConnectWithoutOtpChallengeInput
    connect?: PasswordResetTokenWhereUniqueInput
  }

  export type SignupRiskEvaluationUncheckedCreateNestedManyWithoutRiskOtpChallengeInput = {
    create?: XOR<SignupRiskEvaluationCreateWithoutRiskOtpChallengeInput, SignupRiskEvaluationUncheckedCreateWithoutRiskOtpChallengeInput> | SignupRiskEvaluationCreateWithoutRiskOtpChallengeInput[] | SignupRiskEvaluationUncheckedCreateWithoutRiskOtpChallengeInput[]
    connectOrCreate?: SignupRiskEvaluationCreateOrConnectWithoutRiskOtpChallengeInput | SignupRiskEvaluationCreateOrConnectWithoutRiskOtpChallengeInput[]
    createMany?: SignupRiskEvaluationCreateManyRiskOtpChallengeInputEnvelope
    connect?: SignupRiskEvaluationWhereUniqueInput | SignupRiskEvaluationWhereUniqueInput[]
  }

  export type PasswordResetTokenUncheckedCreateNestedOneWithoutOtpChallengeInput = {
    create?: XOR<PasswordResetTokenCreateWithoutOtpChallengeInput, PasswordResetTokenUncheckedCreateWithoutOtpChallengeInput>
    connectOrCreate?: PasswordResetTokenCreateOrConnectWithoutOtpChallengeInput
    connect?: PasswordResetTokenWhereUniqueInput
  }

  export type EnumOtpPurposeFieldUpdateOperationsInput = {
    set?: $Enums.OtpPurpose
  }

  export type EnumOtpOriginatingFlowFieldUpdateOperationsInput = {
    set?: $Enums.OtpOriginatingFlow
  }

  export type NullableEnumOauthProviderFieldUpdateOperationsInput = {
    set?: $Enums.OauthProvider | null
  }

  export type IdentifierUpdateOneWithoutOtpChallengesNestedInput = {
    create?: XOR<IdentifierCreateWithoutOtpChallengesInput, IdentifierUncheckedCreateWithoutOtpChallengesInput>
    connectOrCreate?: IdentifierCreateOrConnectWithoutOtpChallengesInput
    upsert?: IdentifierUpsertWithoutOtpChallengesInput
    disconnect?: IdentifierWhereInput | boolean
    delete?: IdentifierWhereInput | boolean
    connect?: IdentifierWhereUniqueInput
    update?: XOR<XOR<IdentifierUpdateToOneWithWhereWithoutOtpChallengesInput, IdentifierUpdateWithoutOtpChallengesInput>, IdentifierUncheckedUpdateWithoutOtpChallengesInput>
  }

  export type SignupRiskEvaluationUpdateManyWithoutRiskOtpChallengeNestedInput = {
    create?: XOR<SignupRiskEvaluationCreateWithoutRiskOtpChallengeInput, SignupRiskEvaluationUncheckedCreateWithoutRiskOtpChallengeInput> | SignupRiskEvaluationCreateWithoutRiskOtpChallengeInput[] | SignupRiskEvaluationUncheckedCreateWithoutRiskOtpChallengeInput[]
    connectOrCreate?: SignupRiskEvaluationCreateOrConnectWithoutRiskOtpChallengeInput | SignupRiskEvaluationCreateOrConnectWithoutRiskOtpChallengeInput[]
    upsert?: SignupRiskEvaluationUpsertWithWhereUniqueWithoutRiskOtpChallengeInput | SignupRiskEvaluationUpsertWithWhereUniqueWithoutRiskOtpChallengeInput[]
    createMany?: SignupRiskEvaluationCreateManyRiskOtpChallengeInputEnvelope
    set?: SignupRiskEvaluationWhereUniqueInput | SignupRiskEvaluationWhereUniqueInput[]
    disconnect?: SignupRiskEvaluationWhereUniqueInput | SignupRiskEvaluationWhereUniqueInput[]
    delete?: SignupRiskEvaluationWhereUniqueInput | SignupRiskEvaluationWhereUniqueInput[]
    connect?: SignupRiskEvaluationWhereUniqueInput | SignupRiskEvaluationWhereUniqueInput[]
    update?: SignupRiskEvaluationUpdateWithWhereUniqueWithoutRiskOtpChallengeInput | SignupRiskEvaluationUpdateWithWhereUniqueWithoutRiskOtpChallengeInput[]
    updateMany?: SignupRiskEvaluationUpdateManyWithWhereWithoutRiskOtpChallengeInput | SignupRiskEvaluationUpdateManyWithWhereWithoutRiskOtpChallengeInput[]
    deleteMany?: SignupRiskEvaluationScalarWhereInput | SignupRiskEvaluationScalarWhereInput[]
  }

  export type PasswordResetTokenUpdateOneWithoutOtpChallengeNestedInput = {
    create?: XOR<PasswordResetTokenCreateWithoutOtpChallengeInput, PasswordResetTokenUncheckedCreateWithoutOtpChallengeInput>
    connectOrCreate?: PasswordResetTokenCreateOrConnectWithoutOtpChallengeInput
    upsert?: PasswordResetTokenUpsertWithoutOtpChallengeInput
    disconnect?: PasswordResetTokenWhereInput | boolean
    delete?: PasswordResetTokenWhereInput | boolean
    connect?: PasswordResetTokenWhereUniqueInput
    update?: XOR<XOR<PasswordResetTokenUpdateToOneWithWhereWithoutOtpChallengeInput, PasswordResetTokenUpdateWithoutOtpChallengeInput>, PasswordResetTokenUncheckedUpdateWithoutOtpChallengeInput>
  }

  export type SignupRiskEvaluationUncheckedUpdateManyWithoutRiskOtpChallengeNestedInput = {
    create?: XOR<SignupRiskEvaluationCreateWithoutRiskOtpChallengeInput, SignupRiskEvaluationUncheckedCreateWithoutRiskOtpChallengeInput> | SignupRiskEvaluationCreateWithoutRiskOtpChallengeInput[] | SignupRiskEvaluationUncheckedCreateWithoutRiskOtpChallengeInput[]
    connectOrCreate?: SignupRiskEvaluationCreateOrConnectWithoutRiskOtpChallengeInput | SignupRiskEvaluationCreateOrConnectWithoutRiskOtpChallengeInput[]
    upsert?: SignupRiskEvaluationUpsertWithWhereUniqueWithoutRiskOtpChallengeInput | SignupRiskEvaluationUpsertWithWhereUniqueWithoutRiskOtpChallengeInput[]
    createMany?: SignupRiskEvaluationCreateManyRiskOtpChallengeInputEnvelope
    set?: SignupRiskEvaluationWhereUniqueInput | SignupRiskEvaluationWhereUniqueInput[]
    disconnect?: SignupRiskEvaluationWhereUniqueInput | SignupRiskEvaluationWhereUniqueInput[]
    delete?: SignupRiskEvaluationWhereUniqueInput | SignupRiskEvaluationWhereUniqueInput[]
    connect?: SignupRiskEvaluationWhereUniqueInput | SignupRiskEvaluationWhereUniqueInput[]
    update?: SignupRiskEvaluationUpdateWithWhereUniqueWithoutRiskOtpChallengeInput | SignupRiskEvaluationUpdateWithWhereUniqueWithoutRiskOtpChallengeInput[]
    updateMany?: SignupRiskEvaluationUpdateManyWithWhereWithoutRiskOtpChallengeInput | SignupRiskEvaluationUpdateManyWithWhereWithoutRiskOtpChallengeInput[]
    deleteMany?: SignupRiskEvaluationScalarWhereInput | SignupRiskEvaluationScalarWhereInput[]
  }

  export type PasswordResetTokenUncheckedUpdateOneWithoutOtpChallengeNestedInput = {
    create?: XOR<PasswordResetTokenCreateWithoutOtpChallengeInput, PasswordResetTokenUncheckedCreateWithoutOtpChallengeInput>
    connectOrCreate?: PasswordResetTokenCreateOrConnectWithoutOtpChallengeInput
    upsert?: PasswordResetTokenUpsertWithoutOtpChallengeInput
    disconnect?: PasswordResetTokenWhereInput | boolean
    delete?: PasswordResetTokenWhereInput | boolean
    connect?: PasswordResetTokenWhereUniqueInput
    update?: XOR<XOR<PasswordResetTokenUpdateToOneWithWhereWithoutOtpChallengeInput, PasswordResetTokenUpdateWithoutOtpChallengeInput>, PasswordResetTokenUncheckedUpdateWithoutOtpChallengeInput>
  }

  export type IdentifierCreateNestedOneWithoutPasswordResetTokensInput = {
    create?: XOR<IdentifierCreateWithoutPasswordResetTokensInput, IdentifierUncheckedCreateWithoutPasswordResetTokensInput>
    connectOrCreate?: IdentifierCreateOrConnectWithoutPasswordResetTokensInput
    connect?: IdentifierWhereUniqueInput
  }

  export type OtpChallengeCreateNestedOneWithoutPasswordResetTokenInput = {
    create?: XOR<OtpChallengeCreateWithoutPasswordResetTokenInput, OtpChallengeUncheckedCreateWithoutPasswordResetTokenInput>
    connectOrCreate?: OtpChallengeCreateOrConnectWithoutPasswordResetTokenInput
    connect?: OtpChallengeWhereUniqueInput
  }

  export type IdentifierUpdateOneRequiredWithoutPasswordResetTokensNestedInput = {
    create?: XOR<IdentifierCreateWithoutPasswordResetTokensInput, IdentifierUncheckedCreateWithoutPasswordResetTokensInput>
    connectOrCreate?: IdentifierCreateOrConnectWithoutPasswordResetTokensInput
    upsert?: IdentifierUpsertWithoutPasswordResetTokensInput
    connect?: IdentifierWhereUniqueInput
    update?: XOR<XOR<IdentifierUpdateToOneWithWhereWithoutPasswordResetTokensInput, IdentifierUpdateWithoutPasswordResetTokensInput>, IdentifierUncheckedUpdateWithoutPasswordResetTokensInput>
  }

  export type OtpChallengeUpdateOneRequiredWithoutPasswordResetTokenNestedInput = {
    create?: XOR<OtpChallengeCreateWithoutPasswordResetTokenInput, OtpChallengeUncheckedCreateWithoutPasswordResetTokenInput>
    connectOrCreate?: OtpChallengeCreateOrConnectWithoutPasswordResetTokenInput
    upsert?: OtpChallengeUpsertWithoutPasswordResetTokenInput
    connect?: OtpChallengeWhereUniqueInput
    update?: XOR<XOR<OtpChallengeUpdateToOneWithWhereWithoutPasswordResetTokenInput, OtpChallengeUpdateWithoutPasswordResetTokenInput>, OtpChallengeUncheckedUpdateWithoutPasswordResetTokenInput>
  }

  export type IdentifierCreateNestedOneWithoutTrustedDevicesInput = {
    create?: XOR<IdentifierCreateWithoutTrustedDevicesInput, IdentifierUncheckedCreateWithoutTrustedDevicesInput>
    connectOrCreate?: IdentifierCreateOrConnectWithoutTrustedDevicesInput
    connect?: IdentifierWhereUniqueInput
  }

  export type UserSessionCreateNestedManyWithoutTrustedDeviceInput = {
    create?: XOR<UserSessionCreateWithoutTrustedDeviceInput, UserSessionUncheckedCreateWithoutTrustedDeviceInput> | UserSessionCreateWithoutTrustedDeviceInput[] | UserSessionUncheckedCreateWithoutTrustedDeviceInput[]
    connectOrCreate?: UserSessionCreateOrConnectWithoutTrustedDeviceInput | UserSessionCreateOrConnectWithoutTrustedDeviceInput[]
    createMany?: UserSessionCreateManyTrustedDeviceInputEnvelope
    connect?: UserSessionWhereUniqueInput | UserSessionWhereUniqueInput[]
  }

  export type UserSessionUncheckedCreateNestedManyWithoutTrustedDeviceInput = {
    create?: XOR<UserSessionCreateWithoutTrustedDeviceInput, UserSessionUncheckedCreateWithoutTrustedDeviceInput> | UserSessionCreateWithoutTrustedDeviceInput[] | UserSessionUncheckedCreateWithoutTrustedDeviceInput[]
    connectOrCreate?: UserSessionCreateOrConnectWithoutTrustedDeviceInput | UserSessionCreateOrConnectWithoutTrustedDeviceInput[]
    createMany?: UserSessionCreateManyTrustedDeviceInputEnvelope
    connect?: UserSessionWhereUniqueInput | UserSessionWhereUniqueInput[]
  }

  export type IdentifierUpdateOneRequiredWithoutTrustedDevicesNestedInput = {
    create?: XOR<IdentifierCreateWithoutTrustedDevicesInput, IdentifierUncheckedCreateWithoutTrustedDevicesInput>
    connectOrCreate?: IdentifierCreateOrConnectWithoutTrustedDevicesInput
    upsert?: IdentifierUpsertWithoutTrustedDevicesInput
    connect?: IdentifierWhereUniqueInput
    update?: XOR<XOR<IdentifierUpdateToOneWithWhereWithoutTrustedDevicesInput, IdentifierUpdateWithoutTrustedDevicesInput>, IdentifierUncheckedUpdateWithoutTrustedDevicesInput>
  }

  export type UserSessionUpdateManyWithoutTrustedDeviceNestedInput = {
    create?: XOR<UserSessionCreateWithoutTrustedDeviceInput, UserSessionUncheckedCreateWithoutTrustedDeviceInput> | UserSessionCreateWithoutTrustedDeviceInput[] | UserSessionUncheckedCreateWithoutTrustedDeviceInput[]
    connectOrCreate?: UserSessionCreateOrConnectWithoutTrustedDeviceInput | UserSessionCreateOrConnectWithoutTrustedDeviceInput[]
    upsert?: UserSessionUpsertWithWhereUniqueWithoutTrustedDeviceInput | UserSessionUpsertWithWhereUniqueWithoutTrustedDeviceInput[]
    createMany?: UserSessionCreateManyTrustedDeviceInputEnvelope
    set?: UserSessionWhereUniqueInput | UserSessionWhereUniqueInput[]
    disconnect?: UserSessionWhereUniqueInput | UserSessionWhereUniqueInput[]
    delete?: UserSessionWhereUniqueInput | UserSessionWhereUniqueInput[]
    connect?: UserSessionWhereUniqueInput | UserSessionWhereUniqueInput[]
    update?: UserSessionUpdateWithWhereUniqueWithoutTrustedDeviceInput | UserSessionUpdateWithWhereUniqueWithoutTrustedDeviceInput[]
    updateMany?: UserSessionUpdateManyWithWhereWithoutTrustedDeviceInput | UserSessionUpdateManyWithWhereWithoutTrustedDeviceInput[]
    deleteMany?: UserSessionScalarWhereInput | UserSessionScalarWhereInput[]
  }

  export type UserSessionUncheckedUpdateManyWithoutTrustedDeviceNestedInput = {
    create?: XOR<UserSessionCreateWithoutTrustedDeviceInput, UserSessionUncheckedCreateWithoutTrustedDeviceInput> | UserSessionCreateWithoutTrustedDeviceInput[] | UserSessionUncheckedCreateWithoutTrustedDeviceInput[]
    connectOrCreate?: UserSessionCreateOrConnectWithoutTrustedDeviceInput | UserSessionCreateOrConnectWithoutTrustedDeviceInput[]
    upsert?: UserSessionUpsertWithWhereUniqueWithoutTrustedDeviceInput | UserSessionUpsertWithWhereUniqueWithoutTrustedDeviceInput[]
    createMany?: UserSessionCreateManyTrustedDeviceInputEnvelope
    set?: UserSessionWhereUniqueInput | UserSessionWhereUniqueInput[]
    disconnect?: UserSessionWhereUniqueInput | UserSessionWhereUniqueInput[]
    delete?: UserSessionWhereUniqueInput | UserSessionWhereUniqueInput[]
    connect?: UserSessionWhereUniqueInput | UserSessionWhereUniqueInput[]
    update?: UserSessionUpdateWithWhereUniqueWithoutTrustedDeviceInput | UserSessionUpdateWithWhereUniqueWithoutTrustedDeviceInput[]
    updateMany?: UserSessionUpdateManyWithWhereWithoutTrustedDeviceInput | UserSessionUpdateManyWithWhereWithoutTrustedDeviceInput[]
    deleteMany?: UserSessionScalarWhereInput | UserSessionScalarWhereInput[]
  }

  export type IdentifierCreateNestedOneWithoutSessionsInput = {
    create?: XOR<IdentifierCreateWithoutSessionsInput, IdentifierUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: IdentifierCreateOrConnectWithoutSessionsInput
    connect?: IdentifierWhereUniqueInput
  }

  export type TrustedDeviceCreateNestedOneWithoutSessionsInput = {
    create?: XOR<TrustedDeviceCreateWithoutSessionsInput, TrustedDeviceUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: TrustedDeviceCreateOrConnectWithoutSessionsInput
    connect?: TrustedDeviceWhereUniqueInput
  }

  export type RefreshTokenCreateNestedManyWithoutSessionInput = {
    create?: XOR<RefreshTokenCreateWithoutSessionInput, RefreshTokenUncheckedCreateWithoutSessionInput> | RefreshTokenCreateWithoutSessionInput[] | RefreshTokenUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutSessionInput | RefreshTokenCreateOrConnectWithoutSessionInput[]
    createMany?: RefreshTokenCreateManySessionInputEnvelope
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
  }

  export type RefreshTokenUncheckedCreateNestedManyWithoutSessionInput = {
    create?: XOR<RefreshTokenCreateWithoutSessionInput, RefreshTokenUncheckedCreateWithoutSessionInput> | RefreshTokenCreateWithoutSessionInput[] | RefreshTokenUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutSessionInput | RefreshTokenCreateOrConnectWithoutSessionInput[]
    createMany?: RefreshTokenCreateManySessionInputEnvelope
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
  }

  export type NullableEnumSessionRevokeReasonFieldUpdateOperationsInput = {
    set?: $Enums.SessionRevokeReason | null
  }

  export type IdentifierUpdateOneRequiredWithoutSessionsNestedInput = {
    create?: XOR<IdentifierCreateWithoutSessionsInput, IdentifierUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: IdentifierCreateOrConnectWithoutSessionsInput
    upsert?: IdentifierUpsertWithoutSessionsInput
    connect?: IdentifierWhereUniqueInput
    update?: XOR<XOR<IdentifierUpdateToOneWithWhereWithoutSessionsInput, IdentifierUpdateWithoutSessionsInput>, IdentifierUncheckedUpdateWithoutSessionsInput>
  }

  export type TrustedDeviceUpdateOneWithoutSessionsNestedInput = {
    create?: XOR<TrustedDeviceCreateWithoutSessionsInput, TrustedDeviceUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: TrustedDeviceCreateOrConnectWithoutSessionsInput
    upsert?: TrustedDeviceUpsertWithoutSessionsInput
    disconnect?: TrustedDeviceWhereInput | boolean
    delete?: TrustedDeviceWhereInput | boolean
    connect?: TrustedDeviceWhereUniqueInput
    update?: XOR<XOR<TrustedDeviceUpdateToOneWithWhereWithoutSessionsInput, TrustedDeviceUpdateWithoutSessionsInput>, TrustedDeviceUncheckedUpdateWithoutSessionsInput>
  }

  export type RefreshTokenUpdateManyWithoutSessionNestedInput = {
    create?: XOR<RefreshTokenCreateWithoutSessionInput, RefreshTokenUncheckedCreateWithoutSessionInput> | RefreshTokenCreateWithoutSessionInput[] | RefreshTokenUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutSessionInput | RefreshTokenCreateOrConnectWithoutSessionInput[]
    upsert?: RefreshTokenUpsertWithWhereUniqueWithoutSessionInput | RefreshTokenUpsertWithWhereUniqueWithoutSessionInput[]
    createMany?: RefreshTokenCreateManySessionInputEnvelope
    set?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    disconnect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    delete?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    update?: RefreshTokenUpdateWithWhereUniqueWithoutSessionInput | RefreshTokenUpdateWithWhereUniqueWithoutSessionInput[]
    updateMany?: RefreshTokenUpdateManyWithWhereWithoutSessionInput | RefreshTokenUpdateManyWithWhereWithoutSessionInput[]
    deleteMany?: RefreshTokenScalarWhereInput | RefreshTokenScalarWhereInput[]
  }

  export type RefreshTokenUncheckedUpdateManyWithoutSessionNestedInput = {
    create?: XOR<RefreshTokenCreateWithoutSessionInput, RefreshTokenUncheckedCreateWithoutSessionInput> | RefreshTokenCreateWithoutSessionInput[] | RefreshTokenUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutSessionInput | RefreshTokenCreateOrConnectWithoutSessionInput[]
    upsert?: RefreshTokenUpsertWithWhereUniqueWithoutSessionInput | RefreshTokenUpsertWithWhereUniqueWithoutSessionInput[]
    createMany?: RefreshTokenCreateManySessionInputEnvelope
    set?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    disconnect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    delete?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    update?: RefreshTokenUpdateWithWhereUniqueWithoutSessionInput | RefreshTokenUpdateWithWhereUniqueWithoutSessionInput[]
    updateMany?: RefreshTokenUpdateManyWithWhereWithoutSessionInput | RefreshTokenUpdateManyWithWhereWithoutSessionInput[]
    deleteMany?: RefreshTokenScalarWhereInput | RefreshTokenScalarWhereInput[]
  }

  export type UserSessionCreateNestedOneWithoutRefreshTokensInput = {
    create?: XOR<UserSessionCreateWithoutRefreshTokensInput, UserSessionUncheckedCreateWithoutRefreshTokensInput>
    connectOrCreate?: UserSessionCreateOrConnectWithoutRefreshTokensInput
    connect?: UserSessionWhereUniqueInput
  }

  export type IdentifierCreateNestedOneWithoutRefreshTokensInput = {
    create?: XOR<IdentifierCreateWithoutRefreshTokensInput, IdentifierUncheckedCreateWithoutRefreshTokensInput>
    connectOrCreate?: IdentifierCreateOrConnectWithoutRefreshTokensInput
    connect?: IdentifierWhereUniqueInput
  }

  export type RefreshTokenCreateNestedOneWithoutChildrenInput = {
    create?: XOR<RefreshTokenCreateWithoutChildrenInput, RefreshTokenUncheckedCreateWithoutChildrenInput>
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutChildrenInput
    connect?: RefreshTokenWhereUniqueInput
  }

  export type RefreshTokenCreateNestedManyWithoutParentInput = {
    create?: XOR<RefreshTokenCreateWithoutParentInput, RefreshTokenUncheckedCreateWithoutParentInput> | RefreshTokenCreateWithoutParentInput[] | RefreshTokenUncheckedCreateWithoutParentInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutParentInput | RefreshTokenCreateOrConnectWithoutParentInput[]
    createMany?: RefreshTokenCreateManyParentInputEnvelope
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
  }

  export type RefreshTokenUncheckedCreateNestedManyWithoutParentInput = {
    create?: XOR<RefreshTokenCreateWithoutParentInput, RefreshTokenUncheckedCreateWithoutParentInput> | RefreshTokenCreateWithoutParentInput[] | RefreshTokenUncheckedCreateWithoutParentInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutParentInput | RefreshTokenCreateOrConnectWithoutParentInput[]
    createMany?: RefreshTokenCreateManyParentInputEnvelope
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
  }

  export type UserSessionUpdateOneRequiredWithoutRefreshTokensNestedInput = {
    create?: XOR<UserSessionCreateWithoutRefreshTokensInput, UserSessionUncheckedCreateWithoutRefreshTokensInput>
    connectOrCreate?: UserSessionCreateOrConnectWithoutRefreshTokensInput
    upsert?: UserSessionUpsertWithoutRefreshTokensInput
    connect?: UserSessionWhereUniqueInput
    update?: XOR<XOR<UserSessionUpdateToOneWithWhereWithoutRefreshTokensInput, UserSessionUpdateWithoutRefreshTokensInput>, UserSessionUncheckedUpdateWithoutRefreshTokensInput>
  }

  export type IdentifierUpdateOneRequiredWithoutRefreshTokensNestedInput = {
    create?: XOR<IdentifierCreateWithoutRefreshTokensInput, IdentifierUncheckedCreateWithoutRefreshTokensInput>
    connectOrCreate?: IdentifierCreateOrConnectWithoutRefreshTokensInput
    upsert?: IdentifierUpsertWithoutRefreshTokensInput
    connect?: IdentifierWhereUniqueInput
    update?: XOR<XOR<IdentifierUpdateToOneWithWhereWithoutRefreshTokensInput, IdentifierUpdateWithoutRefreshTokensInput>, IdentifierUncheckedUpdateWithoutRefreshTokensInput>
  }

  export type RefreshTokenUpdateOneWithoutChildrenNestedInput = {
    create?: XOR<RefreshTokenCreateWithoutChildrenInput, RefreshTokenUncheckedCreateWithoutChildrenInput>
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutChildrenInput
    upsert?: RefreshTokenUpsertWithoutChildrenInput
    disconnect?: RefreshTokenWhereInput | boolean
    delete?: RefreshTokenWhereInput | boolean
    connect?: RefreshTokenWhereUniqueInput
    update?: XOR<XOR<RefreshTokenUpdateToOneWithWhereWithoutChildrenInput, RefreshTokenUpdateWithoutChildrenInput>, RefreshTokenUncheckedUpdateWithoutChildrenInput>
  }

  export type RefreshTokenUpdateManyWithoutParentNestedInput = {
    create?: XOR<RefreshTokenCreateWithoutParentInput, RefreshTokenUncheckedCreateWithoutParentInput> | RefreshTokenCreateWithoutParentInput[] | RefreshTokenUncheckedCreateWithoutParentInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutParentInput | RefreshTokenCreateOrConnectWithoutParentInput[]
    upsert?: RefreshTokenUpsertWithWhereUniqueWithoutParentInput | RefreshTokenUpsertWithWhereUniqueWithoutParentInput[]
    createMany?: RefreshTokenCreateManyParentInputEnvelope
    set?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    disconnect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    delete?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    update?: RefreshTokenUpdateWithWhereUniqueWithoutParentInput | RefreshTokenUpdateWithWhereUniqueWithoutParentInput[]
    updateMany?: RefreshTokenUpdateManyWithWhereWithoutParentInput | RefreshTokenUpdateManyWithWhereWithoutParentInput[]
    deleteMany?: RefreshTokenScalarWhereInput | RefreshTokenScalarWhereInput[]
  }

  export type RefreshTokenUncheckedUpdateManyWithoutParentNestedInput = {
    create?: XOR<RefreshTokenCreateWithoutParentInput, RefreshTokenUncheckedCreateWithoutParentInput> | RefreshTokenCreateWithoutParentInput[] | RefreshTokenUncheckedCreateWithoutParentInput[]
    connectOrCreate?: RefreshTokenCreateOrConnectWithoutParentInput | RefreshTokenCreateOrConnectWithoutParentInput[]
    upsert?: RefreshTokenUpsertWithWhereUniqueWithoutParentInput | RefreshTokenUpsertWithWhereUniqueWithoutParentInput[]
    createMany?: RefreshTokenCreateManyParentInputEnvelope
    set?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    disconnect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    delete?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    connect?: RefreshTokenWhereUniqueInput | RefreshTokenWhereUniqueInput[]
    update?: RefreshTokenUpdateWithWhereUniqueWithoutParentInput | RefreshTokenUpdateWithWhereUniqueWithoutParentInput[]
    updateMany?: RefreshTokenUpdateManyWithWhereWithoutParentInput | RefreshTokenUpdateManyWithWhereWithoutParentInput[]
    deleteMany?: RefreshTokenScalarWhereInput | RefreshTokenScalarWhereInput[]
  }

  export type SignupRiskEvaluationCreateNestedOneWithoutOauthPkceStatesInput = {
    create?: XOR<SignupRiskEvaluationCreateWithoutOauthPkceStatesInput, SignupRiskEvaluationUncheckedCreateWithoutOauthPkceStatesInput>
    connectOrCreate?: SignupRiskEvaluationCreateOrConnectWithoutOauthPkceStatesInput
    connect?: SignupRiskEvaluationWhereUniqueInput
  }

  export type SignupRiskEvaluationUpdateOneWithoutOauthPkceStatesNestedInput = {
    create?: XOR<SignupRiskEvaluationCreateWithoutOauthPkceStatesInput, SignupRiskEvaluationUncheckedCreateWithoutOauthPkceStatesInput>
    connectOrCreate?: SignupRiskEvaluationCreateOrConnectWithoutOauthPkceStatesInput
    upsert?: SignupRiskEvaluationUpsertWithoutOauthPkceStatesInput
    disconnect?: SignupRiskEvaluationWhereInput | boolean
    delete?: SignupRiskEvaluationWhereInput | boolean
    connect?: SignupRiskEvaluationWhereUniqueInput
    update?: XOR<XOR<SignupRiskEvaluationUpdateToOneWithWhereWithoutOauthPkceStatesInput, SignupRiskEvaluationUpdateWithoutOauthPkceStatesInput>, SignupRiskEvaluationUncheckedUpdateWithoutOauthPkceStatesInput>
  }

  export type IdentifierCreateNestedOneWithoutOauthIdentitiesInput = {
    create?: XOR<IdentifierCreateWithoutOauthIdentitiesInput, IdentifierUncheckedCreateWithoutOauthIdentitiesInput>
    connectOrCreate?: IdentifierCreateOrConnectWithoutOauthIdentitiesInput
    connect?: IdentifierWhereUniqueInput
  }

  export type EnumOauthProviderFieldUpdateOperationsInput = {
    set?: $Enums.OauthProvider
  }

  export type EnumOauthLinkMethodFieldUpdateOperationsInput = {
    set?: $Enums.OauthLinkMethod
  }

  export type IdentifierUpdateOneRequiredWithoutOauthIdentitiesNestedInput = {
    create?: XOR<IdentifierCreateWithoutOauthIdentitiesInput, IdentifierUncheckedCreateWithoutOauthIdentitiesInput>
    connectOrCreate?: IdentifierCreateOrConnectWithoutOauthIdentitiesInput
    upsert?: IdentifierUpsertWithoutOauthIdentitiesInput
    connect?: IdentifierWhereUniqueInput
    update?: XOR<XOR<IdentifierUpdateToOneWithWhereWithoutOauthIdentitiesInput, IdentifierUpdateWithoutOauthIdentitiesInput>, IdentifierUncheckedUpdateWithoutOauthIdentitiesInput>
  }

  export type IdentifierCreateNestedOneWithoutAuthAuditLogsInput = {
    create?: XOR<IdentifierCreateWithoutAuthAuditLogsInput, IdentifierUncheckedCreateWithoutAuthAuditLogsInput>
    connectOrCreate?: IdentifierCreateOrConnectWithoutAuthAuditLogsInput
    connect?: IdentifierWhereUniqueInput
  }

  export type EnumSecurityEventTypeFieldUpdateOperationsInput = {
    set?: $Enums.SecurityEventType
  }

  export type NullableEnumAuthFlowIntentFieldUpdateOperationsInput = {
    set?: $Enums.AuthFlowIntent | null
  }

  export type IdentifierUpdateOneWithoutAuthAuditLogsNestedInput = {
    create?: XOR<IdentifierCreateWithoutAuthAuditLogsInput, IdentifierUncheckedCreateWithoutAuthAuditLogsInput>
    connectOrCreate?: IdentifierCreateOrConnectWithoutAuthAuditLogsInput
    upsert?: IdentifierUpsertWithoutAuthAuditLogsInput
    disconnect?: IdentifierWhereInput | boolean
    delete?: IdentifierWhereInput | boolean
    connect?: IdentifierWhereUniqueInput
    update?: XOR<XOR<IdentifierUpdateToOneWithWhereWithoutAuthAuditLogsInput, IdentifierUpdateWithoutAuthAuditLogsInput>, IdentifierUncheckedUpdateWithoutAuthAuditLogsInput>
  }

  export type NestedUuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumUserRoleFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleFilter<$PrismaModel> | $Enums.UserRole
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedEnumAuthAccountStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthAccountStatus | EnumAuthAccountStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AuthAccountStatus[] | ListEnumAuthAccountStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AuthAccountStatus[] | ListEnumAuthAccountStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAuthAccountStatusFilter<$PrismaModel> | $Enums.AuthAccountStatus
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedUuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumUserRoleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.UserRole | EnumUserRoleFieldRefInput<$PrismaModel>
    in?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    notIn?: $Enums.UserRole[] | ListEnumUserRoleFieldRefInput<$PrismaModel>
    not?: NestedEnumUserRoleWithAggregatesFilter<$PrismaModel> | $Enums.UserRole
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumUserRoleFilter<$PrismaModel>
    _max?: NestedEnumUserRoleFilter<$PrismaModel>
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumAuthAccountStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthAccountStatus | EnumAuthAccountStatusFieldRefInput<$PrismaModel>
    in?: $Enums.AuthAccountStatus[] | ListEnumAuthAccountStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.AuthAccountStatus[] | ListEnumAuthAccountStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumAuthAccountStatusWithAggregatesFilter<$PrismaModel> | $Enums.AuthAccountStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAuthAccountStatusFilter<$PrismaModel>
    _max?: NestedEnumAuthAccountStatusFilter<$PrismaModel>
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedUuidNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableFilter<$PrismaModel> | string | null
  }

  export type NestedEnumAuthFlowIntentFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthFlowIntent | EnumAuthFlowIntentFieldRefInput<$PrismaModel>
    in?: $Enums.AuthFlowIntent[] | ListEnumAuthFlowIntentFieldRefInput<$PrismaModel>
    notIn?: $Enums.AuthFlowIntent[] | ListEnumAuthFlowIntentFieldRefInput<$PrismaModel>
    not?: NestedEnumAuthFlowIntentFilter<$PrismaModel> | $Enums.AuthFlowIntent
  }

  export type NestedEnumWafSecurityActionFilter<$PrismaModel = never> = {
    equals?: $Enums.WafSecurityAction | EnumWafSecurityActionFieldRefInput<$PrismaModel>
    in?: $Enums.WafSecurityAction[] | ListEnumWafSecurityActionFieldRefInput<$PrismaModel>
    notIn?: $Enums.WafSecurityAction[] | ListEnumWafSecurityActionFieldRefInput<$PrismaModel>
    not?: NestedEnumWafSecurityActionFilter<$PrismaModel> | $Enums.WafSecurityAction
  }

  export type NestedEnumWafChallengeTypeNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.WafChallengeType | EnumWafChallengeTypeFieldRefInput<$PrismaModel> | null
    in?: $Enums.WafChallengeType[] | ListEnumWafChallengeTypeFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.WafChallengeType[] | ListEnumWafChallengeTypeFieldRefInput<$PrismaModel> | null
    not?: NestedEnumWafChallengeTypeNullableFilter<$PrismaModel> | $Enums.WafChallengeType | null
  }

  export type NestedEnumWafChallengeStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.WafChallengeStatus | EnumWafChallengeStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WafChallengeStatus[] | ListEnumWafChallengeStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WafChallengeStatus[] | ListEnumWafChallengeStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWafChallengeStatusFilter<$PrismaModel> | $Enums.WafChallengeStatus
  }

  export type NestedEnumNginxLimitStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.NginxLimitStatus | EnumNginxLimitStatusFieldRefInput<$PrismaModel>
    in?: $Enums.NginxLimitStatus[] | ListEnumNginxLimitStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.NginxLimitStatus[] | ListEnumNginxLimitStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumNginxLimitStatusFilter<$PrismaModel> | $Enums.NginxLimitStatus
  }

  export type NestedEnumGatewayDecisionStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.GatewayDecisionStatus | EnumGatewayDecisionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.GatewayDecisionStatus[] | ListEnumGatewayDecisionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.GatewayDecisionStatus[] | ListEnumGatewayDecisionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumGatewayDecisionStatusFilter<$PrismaModel> | $Enums.GatewayDecisionStatus
  }

  export type NestedEnumGatewayPolicyStatusFilter<$PrismaModel = never> = {
    equals?: $Enums.GatewayPolicyStatus | EnumGatewayPolicyStatusFieldRefInput<$PrismaModel>
    in?: $Enums.GatewayPolicyStatus[] | ListEnumGatewayPolicyStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.GatewayPolicyStatus[] | ListEnumGatewayPolicyStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumGatewayPolicyStatusFilter<$PrismaModel> | $Enums.GatewayPolicyStatus
  }

  export type NestedEnumRiskDecisionFilter<$PrismaModel = never> = {
    equals?: $Enums.RiskDecision | EnumRiskDecisionFieldRefInput<$PrismaModel>
    in?: $Enums.RiskDecision[] | ListEnumRiskDecisionFieldRefInput<$PrismaModel>
    notIn?: $Enums.RiskDecision[] | ListEnumRiskDecisionFieldRefInput<$PrismaModel>
    not?: NestedEnumRiskDecisionFilter<$PrismaModel> | $Enums.RiskDecision
  }

  export type NestedBoolNullableFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableFilter<$PrismaModel> | boolean | null
  }

  export type NestedUuidNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedEnumAuthFlowIntentWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthFlowIntent | EnumAuthFlowIntentFieldRefInput<$PrismaModel>
    in?: $Enums.AuthFlowIntent[] | ListEnumAuthFlowIntentFieldRefInput<$PrismaModel>
    notIn?: $Enums.AuthFlowIntent[] | ListEnumAuthFlowIntentFieldRefInput<$PrismaModel>
    not?: NestedEnumAuthFlowIntentWithAggregatesFilter<$PrismaModel> | $Enums.AuthFlowIntent
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumAuthFlowIntentFilter<$PrismaModel>
    _max?: NestedEnumAuthFlowIntentFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedEnumWafSecurityActionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WafSecurityAction | EnumWafSecurityActionFieldRefInput<$PrismaModel>
    in?: $Enums.WafSecurityAction[] | ListEnumWafSecurityActionFieldRefInput<$PrismaModel>
    notIn?: $Enums.WafSecurityAction[] | ListEnumWafSecurityActionFieldRefInput<$PrismaModel>
    not?: NestedEnumWafSecurityActionWithAggregatesFilter<$PrismaModel> | $Enums.WafSecurityAction
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWafSecurityActionFilter<$PrismaModel>
    _max?: NestedEnumWafSecurityActionFilter<$PrismaModel>
  }

  export type NestedEnumWafChallengeTypeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WafChallengeType | EnumWafChallengeTypeFieldRefInput<$PrismaModel> | null
    in?: $Enums.WafChallengeType[] | ListEnumWafChallengeTypeFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.WafChallengeType[] | ListEnumWafChallengeTypeFieldRefInput<$PrismaModel> | null
    not?: NestedEnumWafChallengeTypeNullableWithAggregatesFilter<$PrismaModel> | $Enums.WafChallengeType | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumWafChallengeTypeNullableFilter<$PrismaModel>
    _max?: NestedEnumWafChallengeTypeNullableFilter<$PrismaModel>
  }

  export type NestedEnumWafChallengeStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.WafChallengeStatus | EnumWafChallengeStatusFieldRefInput<$PrismaModel>
    in?: $Enums.WafChallengeStatus[] | ListEnumWafChallengeStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.WafChallengeStatus[] | ListEnumWafChallengeStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumWafChallengeStatusWithAggregatesFilter<$PrismaModel> | $Enums.WafChallengeStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumWafChallengeStatusFilter<$PrismaModel>
    _max?: NestedEnumWafChallengeStatusFilter<$PrismaModel>
  }

  export type NestedEnumNginxLimitStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.NginxLimitStatus | EnumNginxLimitStatusFieldRefInput<$PrismaModel>
    in?: $Enums.NginxLimitStatus[] | ListEnumNginxLimitStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.NginxLimitStatus[] | ListEnumNginxLimitStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumNginxLimitStatusWithAggregatesFilter<$PrismaModel> | $Enums.NginxLimitStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumNginxLimitStatusFilter<$PrismaModel>
    _max?: NestedEnumNginxLimitStatusFilter<$PrismaModel>
  }

  export type NestedEnumGatewayDecisionStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.GatewayDecisionStatus | EnumGatewayDecisionStatusFieldRefInput<$PrismaModel>
    in?: $Enums.GatewayDecisionStatus[] | ListEnumGatewayDecisionStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.GatewayDecisionStatus[] | ListEnumGatewayDecisionStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumGatewayDecisionStatusWithAggregatesFilter<$PrismaModel> | $Enums.GatewayDecisionStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumGatewayDecisionStatusFilter<$PrismaModel>
    _max?: NestedEnumGatewayDecisionStatusFilter<$PrismaModel>
  }

  export type NestedEnumGatewayPolicyStatusWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.GatewayPolicyStatus | EnumGatewayPolicyStatusFieldRefInput<$PrismaModel>
    in?: $Enums.GatewayPolicyStatus[] | ListEnumGatewayPolicyStatusFieldRefInput<$PrismaModel>
    notIn?: $Enums.GatewayPolicyStatus[] | ListEnumGatewayPolicyStatusFieldRefInput<$PrismaModel>
    not?: NestedEnumGatewayPolicyStatusWithAggregatesFilter<$PrismaModel> | $Enums.GatewayPolicyStatus
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumGatewayPolicyStatusFilter<$PrismaModel>
    _max?: NestedEnumGatewayPolicyStatusFilter<$PrismaModel>
  }

  export type NestedEnumRiskDecisionWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.RiskDecision | EnumRiskDecisionFieldRefInput<$PrismaModel>
    in?: $Enums.RiskDecision[] | ListEnumRiskDecisionFieldRefInput<$PrismaModel>
    notIn?: $Enums.RiskDecision[] | ListEnumRiskDecisionFieldRefInput<$PrismaModel>
    not?: NestedEnumRiskDecisionWithAggregatesFilter<$PrismaModel> | $Enums.RiskDecision
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumRiskDecisionFilter<$PrismaModel>
    _max?: NestedEnumRiskDecisionFilter<$PrismaModel>
  }

  export type NestedBoolNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel> | null
    not?: NestedBoolNullableWithAggregatesFilter<$PrismaModel> | boolean | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedBoolNullableFilter<$PrismaModel>
    _max?: NestedBoolNullableFilter<$PrismaModel>
  }

  export type NestedEnumOtpPurposeFilter<$PrismaModel = never> = {
    equals?: $Enums.OtpPurpose | EnumOtpPurposeFieldRefInput<$PrismaModel>
    in?: $Enums.OtpPurpose[] | ListEnumOtpPurposeFieldRefInput<$PrismaModel>
    notIn?: $Enums.OtpPurpose[] | ListEnumOtpPurposeFieldRefInput<$PrismaModel>
    not?: NestedEnumOtpPurposeFilter<$PrismaModel> | $Enums.OtpPurpose
  }

  export type NestedEnumOtpOriginatingFlowFilter<$PrismaModel = never> = {
    equals?: $Enums.OtpOriginatingFlow | EnumOtpOriginatingFlowFieldRefInput<$PrismaModel>
    in?: $Enums.OtpOriginatingFlow[] | ListEnumOtpOriginatingFlowFieldRefInput<$PrismaModel>
    notIn?: $Enums.OtpOriginatingFlow[] | ListEnumOtpOriginatingFlowFieldRefInput<$PrismaModel>
    not?: NestedEnumOtpOriginatingFlowFilter<$PrismaModel> | $Enums.OtpOriginatingFlow
  }

  export type NestedEnumOauthProviderNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.OauthProvider | EnumOauthProviderFieldRefInput<$PrismaModel> | null
    in?: $Enums.OauthProvider[] | ListEnumOauthProviderFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.OauthProvider[] | ListEnumOauthProviderFieldRefInput<$PrismaModel> | null
    not?: NestedEnumOauthProviderNullableFilter<$PrismaModel> | $Enums.OauthProvider | null
  }

  export type NestedEnumOtpPurposeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OtpPurpose | EnumOtpPurposeFieldRefInput<$PrismaModel>
    in?: $Enums.OtpPurpose[] | ListEnumOtpPurposeFieldRefInput<$PrismaModel>
    notIn?: $Enums.OtpPurpose[] | ListEnumOtpPurposeFieldRefInput<$PrismaModel>
    not?: NestedEnumOtpPurposeWithAggregatesFilter<$PrismaModel> | $Enums.OtpPurpose
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOtpPurposeFilter<$PrismaModel>
    _max?: NestedEnumOtpPurposeFilter<$PrismaModel>
  }

  export type NestedEnumOtpOriginatingFlowWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OtpOriginatingFlow | EnumOtpOriginatingFlowFieldRefInput<$PrismaModel>
    in?: $Enums.OtpOriginatingFlow[] | ListEnumOtpOriginatingFlowFieldRefInput<$PrismaModel>
    notIn?: $Enums.OtpOriginatingFlow[] | ListEnumOtpOriginatingFlowFieldRefInput<$PrismaModel>
    not?: NestedEnumOtpOriginatingFlowWithAggregatesFilter<$PrismaModel> | $Enums.OtpOriginatingFlow
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOtpOriginatingFlowFilter<$PrismaModel>
    _max?: NestedEnumOtpOriginatingFlowFilter<$PrismaModel>
  }

  export type NestedEnumOauthProviderNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OauthProvider | EnumOauthProviderFieldRefInput<$PrismaModel> | null
    in?: $Enums.OauthProvider[] | ListEnumOauthProviderFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.OauthProvider[] | ListEnumOauthProviderFieldRefInput<$PrismaModel> | null
    not?: NestedEnumOauthProviderNullableWithAggregatesFilter<$PrismaModel> | $Enums.OauthProvider | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumOauthProviderNullableFilter<$PrismaModel>
    _max?: NestedEnumOauthProviderNullableFilter<$PrismaModel>
  }

  export type NestedEnumSessionRevokeReasonNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.SessionRevokeReason | EnumSessionRevokeReasonFieldRefInput<$PrismaModel> | null
    in?: $Enums.SessionRevokeReason[] | ListEnumSessionRevokeReasonFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.SessionRevokeReason[] | ListEnumSessionRevokeReasonFieldRefInput<$PrismaModel> | null
    not?: NestedEnumSessionRevokeReasonNullableFilter<$PrismaModel> | $Enums.SessionRevokeReason | null
  }

  export type NestedEnumSessionRevokeReasonNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SessionRevokeReason | EnumSessionRevokeReasonFieldRefInput<$PrismaModel> | null
    in?: $Enums.SessionRevokeReason[] | ListEnumSessionRevokeReasonFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.SessionRevokeReason[] | ListEnumSessionRevokeReasonFieldRefInput<$PrismaModel> | null
    not?: NestedEnumSessionRevokeReasonNullableWithAggregatesFilter<$PrismaModel> | $Enums.SessionRevokeReason | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumSessionRevokeReasonNullableFilter<$PrismaModel>
    _max?: NestedEnumSessionRevokeReasonNullableFilter<$PrismaModel>
  }

  export type NestedEnumOauthProviderFilter<$PrismaModel = never> = {
    equals?: $Enums.OauthProvider | EnumOauthProviderFieldRefInput<$PrismaModel>
    in?: $Enums.OauthProvider[] | ListEnumOauthProviderFieldRefInput<$PrismaModel>
    notIn?: $Enums.OauthProvider[] | ListEnumOauthProviderFieldRefInput<$PrismaModel>
    not?: NestedEnumOauthProviderFilter<$PrismaModel> | $Enums.OauthProvider
  }

  export type NestedEnumOauthLinkMethodFilter<$PrismaModel = never> = {
    equals?: $Enums.OauthLinkMethod | EnumOauthLinkMethodFieldRefInput<$PrismaModel>
    in?: $Enums.OauthLinkMethod[] | ListEnumOauthLinkMethodFieldRefInput<$PrismaModel>
    notIn?: $Enums.OauthLinkMethod[] | ListEnumOauthLinkMethodFieldRefInput<$PrismaModel>
    not?: NestedEnumOauthLinkMethodFilter<$PrismaModel> | $Enums.OauthLinkMethod
  }

  export type NestedEnumOauthProviderWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OauthProvider | EnumOauthProviderFieldRefInput<$PrismaModel>
    in?: $Enums.OauthProvider[] | ListEnumOauthProviderFieldRefInput<$PrismaModel>
    notIn?: $Enums.OauthProvider[] | ListEnumOauthProviderFieldRefInput<$PrismaModel>
    not?: NestedEnumOauthProviderWithAggregatesFilter<$PrismaModel> | $Enums.OauthProvider
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOauthProviderFilter<$PrismaModel>
    _max?: NestedEnumOauthProviderFilter<$PrismaModel>
  }

  export type NestedEnumOauthLinkMethodWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.OauthLinkMethod | EnumOauthLinkMethodFieldRefInput<$PrismaModel>
    in?: $Enums.OauthLinkMethod[] | ListEnumOauthLinkMethodFieldRefInput<$PrismaModel>
    notIn?: $Enums.OauthLinkMethod[] | ListEnumOauthLinkMethodFieldRefInput<$PrismaModel>
    not?: NestedEnumOauthLinkMethodWithAggregatesFilter<$PrismaModel> | $Enums.OauthLinkMethod
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumOauthLinkMethodFilter<$PrismaModel>
    _max?: NestedEnumOauthLinkMethodFilter<$PrismaModel>
  }

  export type NestedEnumSecurityEventTypeFilter<$PrismaModel = never> = {
    equals?: $Enums.SecurityEventType | EnumSecurityEventTypeFieldRefInput<$PrismaModel>
    in?: $Enums.SecurityEventType[] | ListEnumSecurityEventTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.SecurityEventType[] | ListEnumSecurityEventTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumSecurityEventTypeFilter<$PrismaModel> | $Enums.SecurityEventType
  }

  export type NestedEnumAuthFlowIntentNullableFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthFlowIntent | EnumAuthFlowIntentFieldRefInput<$PrismaModel> | null
    in?: $Enums.AuthFlowIntent[] | ListEnumAuthFlowIntentFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.AuthFlowIntent[] | ListEnumAuthFlowIntentFieldRefInput<$PrismaModel> | null
    not?: NestedEnumAuthFlowIntentNullableFilter<$PrismaModel> | $Enums.AuthFlowIntent | null
  }

  export type NestedEnumSecurityEventTypeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.SecurityEventType | EnumSecurityEventTypeFieldRefInput<$PrismaModel>
    in?: $Enums.SecurityEventType[] | ListEnumSecurityEventTypeFieldRefInput<$PrismaModel>
    notIn?: $Enums.SecurityEventType[] | ListEnumSecurityEventTypeFieldRefInput<$PrismaModel>
    not?: NestedEnumSecurityEventTypeWithAggregatesFilter<$PrismaModel> | $Enums.SecurityEventType
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumSecurityEventTypeFilter<$PrismaModel>
    _max?: NestedEnumSecurityEventTypeFilter<$PrismaModel>
  }

  export type NestedEnumAuthFlowIntentNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.AuthFlowIntent | EnumAuthFlowIntentFieldRefInput<$PrismaModel> | null
    in?: $Enums.AuthFlowIntent[] | ListEnumAuthFlowIntentFieldRefInput<$PrismaModel> | null
    notIn?: $Enums.AuthFlowIntent[] | ListEnumAuthFlowIntentFieldRefInput<$PrismaModel> | null
    not?: NestedEnumAuthFlowIntentNullableWithAggregatesFilter<$PrismaModel> | $Enums.AuthFlowIntent | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedEnumAuthFlowIntentNullableFilter<$PrismaModel>
    _max?: NestedEnumAuthFlowIntentNullableFilter<$PrismaModel>
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> = 
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type SignupRiskEvaluationCreateWithoutUserInput = {
    id?: string
    emailNormalized?: string | null
    flowIntent: $Enums.AuthFlowIntent
    edgeRequestId: string
    wafBotScore?: number | null
    wafBotSignals?: SignupRiskEvaluationCreatewafBotSignalsInput | string[]
    wafIpReputation?: string | null
    wafSecurityAction: $Enums.WafSecurityAction
    wafChallengeType?: $Enums.WafChallengeType | null
    wafChallengeStatus?: $Enums.WafChallengeStatus
    wafRateLimitTriggered?: boolean
    nginxRequestId: string
    clientIp: string
    peerIp: string
    requestMethod: string
    requestUri: string
    connectionConcurrency?: number | null
    connectionLimitStatus: $Enums.NginxLimitStatus
    localRateLimitOutcome: $Enums.NginxLimitStatus
    gatewayRequestId: string
    gatewayRateLimitStatus: $Enums.GatewayDecisionStatus
    gatewayPolicyStatus: $Enums.GatewayPolicyStatus
    upstreamService?: string
    deviceFingerprintHash: string
    userAgent: string
    coarseLocation?: string | null
    isDisposableEmail?: boolean
    isRateOrSubnetSurge?: boolean
    totalRiskScore: number
    decision: $Enums.RiskDecision
    riskOtpPassed?: boolean | null
    createdAt?: Date | string
    riskOtpChallenge?: OtpChallengeCreateNestedOneWithoutRiskEvaluationsInput
    oauthPkceStates?: OauthPkceStateCreateNestedManyWithoutRiskEvaluationInput
  }

  export type SignupRiskEvaluationUncheckedCreateWithoutUserInput = {
    id?: string
    emailNormalized?: string | null
    flowIntent: $Enums.AuthFlowIntent
    edgeRequestId: string
    wafBotScore?: number | null
    wafBotSignals?: SignupRiskEvaluationCreatewafBotSignalsInput | string[]
    wafIpReputation?: string | null
    wafSecurityAction: $Enums.WafSecurityAction
    wafChallengeType?: $Enums.WafChallengeType | null
    wafChallengeStatus?: $Enums.WafChallengeStatus
    wafRateLimitTriggered?: boolean
    nginxRequestId: string
    clientIp: string
    peerIp: string
    requestMethod: string
    requestUri: string
    connectionConcurrency?: number | null
    connectionLimitStatus: $Enums.NginxLimitStatus
    localRateLimitOutcome: $Enums.NginxLimitStatus
    gatewayRequestId: string
    gatewayRateLimitStatus: $Enums.GatewayDecisionStatus
    gatewayPolicyStatus: $Enums.GatewayPolicyStatus
    upstreamService?: string
    deviceFingerprintHash: string
    userAgent: string
    coarseLocation?: string | null
    isDisposableEmail?: boolean
    isRateOrSubnetSurge?: boolean
    totalRiskScore: number
    decision: $Enums.RiskDecision
    riskOtpChallengeId?: string | null
    riskOtpPassed?: boolean | null
    createdAt?: Date | string
    oauthPkceStates?: OauthPkceStateUncheckedCreateNestedManyWithoutRiskEvaluationInput
  }

  export type SignupRiskEvaluationCreateOrConnectWithoutUserInput = {
    where: SignupRiskEvaluationWhereUniqueInput
    create: XOR<SignupRiskEvaluationCreateWithoutUserInput, SignupRiskEvaluationUncheckedCreateWithoutUserInput>
  }

  export type SignupRiskEvaluationCreateManyUserInputEnvelope = {
    data: SignupRiskEvaluationCreateManyUserInput | SignupRiskEvaluationCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type OtpChallengeCreateWithoutUserInput = {
    id?: string
    emailNormalized: string
    purpose: $Enums.OtpPurpose
    originatingFlow: $Enums.OtpOriginatingFlow
    originatingFlowIntent: $Enums.AuthFlowIntent
    otpHash: string
    attempts?: number
    maxAttempts?: number
    isLocked?: boolean
    pendingOauthProvider?: $Enums.OauthProvider | null
    pendingOauthSub?: string | null
    pendingOauthName?: string | null
    requestIp: string
    deviceFingerprintHash: string
    expiresAt: Date | string
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    createdAt?: Date | string
    riskEvaluations?: SignupRiskEvaluationCreateNestedManyWithoutRiskOtpChallengeInput
    passwordResetToken?: PasswordResetTokenCreateNestedOneWithoutOtpChallengeInput
  }

  export type OtpChallengeUncheckedCreateWithoutUserInput = {
    id?: string
    emailNormalized: string
    purpose: $Enums.OtpPurpose
    originatingFlow: $Enums.OtpOriginatingFlow
    originatingFlowIntent: $Enums.AuthFlowIntent
    otpHash: string
    attempts?: number
    maxAttempts?: number
    isLocked?: boolean
    pendingOauthProvider?: $Enums.OauthProvider | null
    pendingOauthSub?: string | null
    pendingOauthName?: string | null
    requestIp: string
    deviceFingerprintHash: string
    expiresAt: Date | string
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    createdAt?: Date | string
    riskEvaluations?: SignupRiskEvaluationUncheckedCreateNestedManyWithoutRiskOtpChallengeInput
    passwordResetToken?: PasswordResetTokenUncheckedCreateNestedOneWithoutOtpChallengeInput
  }

  export type OtpChallengeCreateOrConnectWithoutUserInput = {
    where: OtpChallengeWhereUniqueInput
    create: XOR<OtpChallengeCreateWithoutUserInput, OtpChallengeUncheckedCreateWithoutUserInput>
  }

  export type OtpChallengeCreateManyUserInputEnvelope = {
    data: OtpChallengeCreateManyUserInput | OtpChallengeCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type TrustedDeviceCreateWithoutUserInput = {
    id?: string
    deviceFingerprintHash: string
    browser?: string | null
    os?: string | null
    userAgent: string
    lastIp: string
    coarseLocation?: string | null
    isInitialSignupDevice?: boolean
    isRevoked?: boolean
    lastSeenAt?: Date | string
    trustedUntil: Date | string
    createdAt?: Date | string
    sessions?: UserSessionCreateNestedManyWithoutTrustedDeviceInput
  }

  export type TrustedDeviceUncheckedCreateWithoutUserInput = {
    id?: string
    deviceFingerprintHash: string
    browser?: string | null
    os?: string | null
    userAgent: string
    lastIp: string
    coarseLocation?: string | null
    isInitialSignupDevice?: boolean
    isRevoked?: boolean
    lastSeenAt?: Date | string
    trustedUntil: Date | string
    createdAt?: Date | string
    sessions?: UserSessionUncheckedCreateNestedManyWithoutTrustedDeviceInput
  }

  export type TrustedDeviceCreateOrConnectWithoutUserInput = {
    where: TrustedDeviceWhereUniqueInput
    create: XOR<TrustedDeviceCreateWithoutUserInput, TrustedDeviceUncheckedCreateWithoutUserInput>
  }

  export type TrustedDeviceCreateManyUserInputEnvelope = {
    data: TrustedDeviceCreateManyUserInput | TrustedDeviceCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type UserSessionCreateWithoutUserInput = {
    id?: string
    familyId?: string
    clientIp: string
    deviceFingerprintHash: string
    isActive?: boolean
    revokedAt?: Date | string | null
    revokeReason?: $Enums.SessionRevokeReason | null
    lastActiveAt?: Date | string
    expiresAt: Date | string
    createdAt?: Date | string
    trustedDevice?: TrustedDeviceCreateNestedOneWithoutSessionsInput
    refreshTokens?: RefreshTokenCreateNestedManyWithoutSessionInput
  }

  export type UserSessionUncheckedCreateWithoutUserInput = {
    id?: string
    trustedDeviceId?: string | null
    familyId?: string
    clientIp: string
    deviceFingerprintHash: string
    isActive?: boolean
    revokedAt?: Date | string | null
    revokeReason?: $Enums.SessionRevokeReason | null
    lastActiveAt?: Date | string
    expiresAt: Date | string
    createdAt?: Date | string
    refreshTokens?: RefreshTokenUncheckedCreateNestedManyWithoutSessionInput
  }

  export type UserSessionCreateOrConnectWithoutUserInput = {
    where: UserSessionWhereUniqueInput
    create: XOR<UserSessionCreateWithoutUserInput, UserSessionUncheckedCreateWithoutUserInput>
  }

  export type UserSessionCreateManyUserInputEnvelope = {
    data: UserSessionCreateManyUserInput | UserSessionCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type RefreshTokenCreateWithoutUserInput = {
    id?: string
    familyId: string
    tokenHash: string
    isRevoked?: boolean
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    expiresAt: Date | string
    createdAt?: Date | string
    session: UserSessionCreateNestedOneWithoutRefreshTokensInput
    parent?: RefreshTokenCreateNestedOneWithoutChildrenInput
    children?: RefreshTokenCreateNestedManyWithoutParentInput
  }

  export type RefreshTokenUncheckedCreateWithoutUserInput = {
    id?: string
    sessionId: string
    familyId: string
    tokenHash: string
    parentTokenId?: string | null
    isRevoked?: boolean
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    expiresAt: Date | string
    createdAt?: Date | string
    children?: RefreshTokenUncheckedCreateNestedManyWithoutParentInput
  }

  export type RefreshTokenCreateOrConnectWithoutUserInput = {
    where: RefreshTokenWhereUniqueInput
    create: XOR<RefreshTokenCreateWithoutUserInput, RefreshTokenUncheckedCreateWithoutUserInput>
  }

  export type RefreshTokenCreateManyUserInputEnvelope = {
    data: RefreshTokenCreateManyUserInput | RefreshTokenCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type OauthIdentityCreateWithoutUserInput = {
    id?: string
    provider?: $Enums.OauthProvider
    providerUserId: string
    googleSub?: string | null
    providerEmail: string
    providerEmailVerified?: boolean
    providerName?: string | null
    linkedVia: $Enums.OauthLinkMethod
    lastUsedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OauthIdentityUncheckedCreateWithoutUserInput = {
    id?: string
    provider?: $Enums.OauthProvider
    providerUserId: string
    googleSub?: string | null
    providerEmail: string
    providerEmailVerified?: boolean
    providerName?: string | null
    linkedVia: $Enums.OauthLinkMethod
    lastUsedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type OauthIdentityCreateOrConnectWithoutUserInput = {
    where: OauthIdentityWhereUniqueInput
    create: XOR<OauthIdentityCreateWithoutUserInput, OauthIdentityUncheckedCreateWithoutUserInput>
  }

  export type OauthIdentityCreateManyUserInputEnvelope = {
    data: OauthIdentityCreateManyUserInput | OauthIdentityCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type AuthAuditLogCreateWithoutUserInput = {
    id?: string
    emailAttempted?: string | null
    eventType: $Enums.SecurityEventType
    flowIntent?: $Enums.AuthFlowIntent | null
    nginxRequestId?: string | null
    clientIp: string
    deviceFingerprintHash?: string | null
    userAgent?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AuthAuditLogUncheckedCreateWithoutUserInput = {
    id?: string
    emailAttempted?: string | null
    eventType: $Enums.SecurityEventType
    flowIntent?: $Enums.AuthFlowIntent | null
    nginxRequestId?: string | null
    clientIp: string
    deviceFingerprintHash?: string | null
    userAgent?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AuthAuditLogCreateOrConnectWithoutUserInput = {
    where: AuthAuditLogWhereUniqueInput
    create: XOR<AuthAuditLogCreateWithoutUserInput, AuthAuditLogUncheckedCreateWithoutUserInput>
  }

  export type AuthAuditLogCreateManyUserInputEnvelope = {
    data: AuthAuditLogCreateManyUserInput | AuthAuditLogCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type PasswordResetTokenCreateWithoutUserInput = {
    id?: string
    tokenHash: string
    expiresAt: Date | string
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    createdAt?: Date | string
    otpChallenge: OtpChallengeCreateNestedOneWithoutPasswordResetTokenInput
  }

  export type PasswordResetTokenUncheckedCreateWithoutUserInput = {
    id?: string
    otpChallengeId: string
    tokenHash: string
    expiresAt: Date | string
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type PasswordResetTokenCreateOrConnectWithoutUserInput = {
    where: PasswordResetTokenWhereUniqueInput
    create: XOR<PasswordResetTokenCreateWithoutUserInput, PasswordResetTokenUncheckedCreateWithoutUserInput>
  }

  export type PasswordResetTokenCreateManyUserInputEnvelope = {
    data: PasswordResetTokenCreateManyUserInput | PasswordResetTokenCreateManyUserInput[]
    skipDuplicates?: boolean
  }

  export type SignupRiskEvaluationUpsertWithWhereUniqueWithoutUserInput = {
    where: SignupRiskEvaluationWhereUniqueInput
    update: XOR<SignupRiskEvaluationUpdateWithoutUserInput, SignupRiskEvaluationUncheckedUpdateWithoutUserInput>
    create: XOR<SignupRiskEvaluationCreateWithoutUserInput, SignupRiskEvaluationUncheckedCreateWithoutUserInput>
  }

  export type SignupRiskEvaluationUpdateWithWhereUniqueWithoutUserInput = {
    where: SignupRiskEvaluationWhereUniqueInput
    data: XOR<SignupRiskEvaluationUpdateWithoutUserInput, SignupRiskEvaluationUncheckedUpdateWithoutUserInput>
  }

  export type SignupRiskEvaluationUpdateManyWithWhereWithoutUserInput = {
    where: SignupRiskEvaluationScalarWhereInput
    data: XOR<SignupRiskEvaluationUpdateManyMutationInput, SignupRiskEvaluationUncheckedUpdateManyWithoutUserInput>
  }

  export type SignupRiskEvaluationScalarWhereInput = {
    AND?: SignupRiskEvaluationScalarWhereInput | SignupRiskEvaluationScalarWhereInput[]
    OR?: SignupRiskEvaluationScalarWhereInput[]
    NOT?: SignupRiskEvaluationScalarWhereInput | SignupRiskEvaluationScalarWhereInput[]
    id?: UuidFilter<"SignupRiskEvaluation"> | string
    userId?: UuidNullableFilter<"SignupRiskEvaluation"> | string | null
    emailNormalized?: StringNullableFilter<"SignupRiskEvaluation"> | string | null
    flowIntent?: EnumAuthFlowIntentFilter<"SignupRiskEvaluation"> | $Enums.AuthFlowIntent
    edgeRequestId?: StringFilter<"SignupRiskEvaluation"> | string
    wafBotScore?: IntNullableFilter<"SignupRiskEvaluation"> | number | null
    wafBotSignals?: StringNullableListFilter<"SignupRiskEvaluation">
    wafIpReputation?: StringNullableFilter<"SignupRiskEvaluation"> | string | null
    wafSecurityAction?: EnumWafSecurityActionFilter<"SignupRiskEvaluation"> | $Enums.WafSecurityAction
    wafChallengeType?: EnumWafChallengeTypeNullableFilter<"SignupRiskEvaluation"> | $Enums.WafChallengeType | null
    wafChallengeStatus?: EnumWafChallengeStatusFilter<"SignupRiskEvaluation"> | $Enums.WafChallengeStatus
    wafRateLimitTriggered?: BoolFilter<"SignupRiskEvaluation"> | boolean
    nginxRequestId?: StringFilter<"SignupRiskEvaluation"> | string
    clientIp?: StringFilter<"SignupRiskEvaluation"> | string
    peerIp?: StringFilter<"SignupRiskEvaluation"> | string
    requestMethod?: StringFilter<"SignupRiskEvaluation"> | string
    requestUri?: StringFilter<"SignupRiskEvaluation"> | string
    connectionConcurrency?: IntNullableFilter<"SignupRiskEvaluation"> | number | null
    connectionLimitStatus?: EnumNginxLimitStatusFilter<"SignupRiskEvaluation"> | $Enums.NginxLimitStatus
    localRateLimitOutcome?: EnumNginxLimitStatusFilter<"SignupRiskEvaluation"> | $Enums.NginxLimitStatus
    gatewayRequestId?: StringFilter<"SignupRiskEvaluation"> | string
    gatewayRateLimitStatus?: EnumGatewayDecisionStatusFilter<"SignupRiskEvaluation"> | $Enums.GatewayDecisionStatus
    gatewayPolicyStatus?: EnumGatewayPolicyStatusFilter<"SignupRiskEvaluation"> | $Enums.GatewayPolicyStatus
    upstreamService?: StringFilter<"SignupRiskEvaluation"> | string
    deviceFingerprintHash?: StringFilter<"SignupRiskEvaluation"> | string
    userAgent?: StringFilter<"SignupRiskEvaluation"> | string
    coarseLocation?: StringNullableFilter<"SignupRiskEvaluation"> | string | null
    isDisposableEmail?: BoolFilter<"SignupRiskEvaluation"> | boolean
    isRateOrSubnetSurge?: BoolFilter<"SignupRiskEvaluation"> | boolean
    totalRiskScore?: IntFilter<"SignupRiskEvaluation"> | number
    decision?: EnumRiskDecisionFilter<"SignupRiskEvaluation"> | $Enums.RiskDecision
    riskOtpChallengeId?: UuidNullableFilter<"SignupRiskEvaluation"> | string | null
    riskOtpPassed?: BoolNullableFilter<"SignupRiskEvaluation"> | boolean | null
    createdAt?: DateTimeFilter<"SignupRiskEvaluation"> | Date | string
  }

  export type OtpChallengeUpsertWithWhereUniqueWithoutUserInput = {
    where: OtpChallengeWhereUniqueInput
    update: XOR<OtpChallengeUpdateWithoutUserInput, OtpChallengeUncheckedUpdateWithoutUserInput>
    create: XOR<OtpChallengeCreateWithoutUserInput, OtpChallengeUncheckedCreateWithoutUserInput>
  }

  export type OtpChallengeUpdateWithWhereUniqueWithoutUserInput = {
    where: OtpChallengeWhereUniqueInput
    data: XOR<OtpChallengeUpdateWithoutUserInput, OtpChallengeUncheckedUpdateWithoutUserInput>
  }

  export type OtpChallengeUpdateManyWithWhereWithoutUserInput = {
    where: OtpChallengeScalarWhereInput
    data: XOR<OtpChallengeUpdateManyMutationInput, OtpChallengeUncheckedUpdateManyWithoutUserInput>
  }

  export type OtpChallengeScalarWhereInput = {
    AND?: OtpChallengeScalarWhereInput | OtpChallengeScalarWhereInput[]
    OR?: OtpChallengeScalarWhereInput[]
    NOT?: OtpChallengeScalarWhereInput | OtpChallengeScalarWhereInput[]
    id?: UuidFilter<"OtpChallenge"> | string
    userId?: UuidNullableFilter<"OtpChallenge"> | string | null
    emailNormalized?: StringFilter<"OtpChallenge"> | string
    purpose?: EnumOtpPurposeFilter<"OtpChallenge"> | $Enums.OtpPurpose
    originatingFlow?: EnumOtpOriginatingFlowFilter<"OtpChallenge"> | $Enums.OtpOriginatingFlow
    originatingFlowIntent?: EnumAuthFlowIntentFilter<"OtpChallenge"> | $Enums.AuthFlowIntent
    otpHash?: StringFilter<"OtpChallenge"> | string
    attempts?: IntFilter<"OtpChallenge"> | number
    maxAttempts?: IntFilter<"OtpChallenge"> | number
    isLocked?: BoolFilter<"OtpChallenge"> | boolean
    pendingOauthProvider?: EnumOauthProviderNullableFilter<"OtpChallenge"> | $Enums.OauthProvider | null
    pendingOauthSub?: StringNullableFilter<"OtpChallenge"> | string | null
    pendingOauthName?: StringNullableFilter<"OtpChallenge"> | string | null
    requestIp?: StringFilter<"OtpChallenge"> | string
    deviceFingerprintHash?: StringFilter<"OtpChallenge"> | string
    expiresAt?: DateTimeFilter<"OtpChallenge"> | Date | string
    usedAt?: DateTimeNullableFilter<"OtpChallenge"> | Date | string | null
    revokedAt?: DateTimeNullableFilter<"OtpChallenge"> | Date | string | null
    createdAt?: DateTimeFilter<"OtpChallenge"> | Date | string
  }

  export type TrustedDeviceUpsertWithWhereUniqueWithoutUserInput = {
    where: TrustedDeviceWhereUniqueInput
    update: XOR<TrustedDeviceUpdateWithoutUserInput, TrustedDeviceUncheckedUpdateWithoutUserInput>
    create: XOR<TrustedDeviceCreateWithoutUserInput, TrustedDeviceUncheckedCreateWithoutUserInput>
  }

  export type TrustedDeviceUpdateWithWhereUniqueWithoutUserInput = {
    where: TrustedDeviceWhereUniqueInput
    data: XOR<TrustedDeviceUpdateWithoutUserInput, TrustedDeviceUncheckedUpdateWithoutUserInput>
  }

  export type TrustedDeviceUpdateManyWithWhereWithoutUserInput = {
    where: TrustedDeviceScalarWhereInput
    data: XOR<TrustedDeviceUpdateManyMutationInput, TrustedDeviceUncheckedUpdateManyWithoutUserInput>
  }

  export type TrustedDeviceScalarWhereInput = {
    AND?: TrustedDeviceScalarWhereInput | TrustedDeviceScalarWhereInput[]
    OR?: TrustedDeviceScalarWhereInput[]
    NOT?: TrustedDeviceScalarWhereInput | TrustedDeviceScalarWhereInput[]
    id?: UuidFilter<"TrustedDevice"> | string
    userId?: UuidFilter<"TrustedDevice"> | string
    deviceFingerprintHash?: StringFilter<"TrustedDevice"> | string
    browser?: StringNullableFilter<"TrustedDevice"> | string | null
    os?: StringNullableFilter<"TrustedDevice"> | string | null
    userAgent?: StringFilter<"TrustedDevice"> | string
    lastIp?: StringFilter<"TrustedDevice"> | string
    coarseLocation?: StringNullableFilter<"TrustedDevice"> | string | null
    isInitialSignupDevice?: BoolFilter<"TrustedDevice"> | boolean
    isRevoked?: BoolFilter<"TrustedDevice"> | boolean
    lastSeenAt?: DateTimeFilter<"TrustedDevice"> | Date | string
    trustedUntil?: DateTimeFilter<"TrustedDevice"> | Date | string
    createdAt?: DateTimeFilter<"TrustedDevice"> | Date | string
  }

  export type UserSessionUpsertWithWhereUniqueWithoutUserInput = {
    where: UserSessionWhereUniqueInput
    update: XOR<UserSessionUpdateWithoutUserInput, UserSessionUncheckedUpdateWithoutUserInput>
    create: XOR<UserSessionCreateWithoutUserInput, UserSessionUncheckedCreateWithoutUserInput>
  }

  export type UserSessionUpdateWithWhereUniqueWithoutUserInput = {
    where: UserSessionWhereUniqueInput
    data: XOR<UserSessionUpdateWithoutUserInput, UserSessionUncheckedUpdateWithoutUserInput>
  }

  export type UserSessionUpdateManyWithWhereWithoutUserInput = {
    where: UserSessionScalarWhereInput
    data: XOR<UserSessionUpdateManyMutationInput, UserSessionUncheckedUpdateManyWithoutUserInput>
  }

  export type UserSessionScalarWhereInput = {
    AND?: UserSessionScalarWhereInput | UserSessionScalarWhereInput[]
    OR?: UserSessionScalarWhereInput[]
    NOT?: UserSessionScalarWhereInput | UserSessionScalarWhereInput[]
    id?: UuidFilter<"UserSession"> | string
    userId?: UuidFilter<"UserSession"> | string
    trustedDeviceId?: UuidNullableFilter<"UserSession"> | string | null
    familyId?: UuidFilter<"UserSession"> | string
    clientIp?: StringFilter<"UserSession"> | string
    deviceFingerprintHash?: StringFilter<"UserSession"> | string
    isActive?: BoolFilter<"UserSession"> | boolean
    revokedAt?: DateTimeNullableFilter<"UserSession"> | Date | string | null
    revokeReason?: EnumSessionRevokeReasonNullableFilter<"UserSession"> | $Enums.SessionRevokeReason | null
    lastActiveAt?: DateTimeFilter<"UserSession"> | Date | string
    expiresAt?: DateTimeFilter<"UserSession"> | Date | string
    createdAt?: DateTimeFilter<"UserSession"> | Date | string
  }

  export type RefreshTokenUpsertWithWhereUniqueWithoutUserInput = {
    where: RefreshTokenWhereUniqueInput
    update: XOR<RefreshTokenUpdateWithoutUserInput, RefreshTokenUncheckedUpdateWithoutUserInput>
    create: XOR<RefreshTokenCreateWithoutUserInput, RefreshTokenUncheckedCreateWithoutUserInput>
  }

  export type RefreshTokenUpdateWithWhereUniqueWithoutUserInput = {
    where: RefreshTokenWhereUniqueInput
    data: XOR<RefreshTokenUpdateWithoutUserInput, RefreshTokenUncheckedUpdateWithoutUserInput>
  }

  export type RefreshTokenUpdateManyWithWhereWithoutUserInput = {
    where: RefreshTokenScalarWhereInput
    data: XOR<RefreshTokenUpdateManyMutationInput, RefreshTokenUncheckedUpdateManyWithoutUserInput>
  }

  export type RefreshTokenScalarWhereInput = {
    AND?: RefreshTokenScalarWhereInput | RefreshTokenScalarWhereInput[]
    OR?: RefreshTokenScalarWhereInput[]
    NOT?: RefreshTokenScalarWhereInput | RefreshTokenScalarWhereInput[]
    id?: UuidFilter<"RefreshToken"> | string
    sessionId?: UuidFilter<"RefreshToken"> | string
    userId?: UuidFilter<"RefreshToken"> | string
    familyId?: UuidFilter<"RefreshToken"> | string
    tokenHash?: StringFilter<"RefreshToken"> | string
    parentTokenId?: UuidNullableFilter<"RefreshToken"> | string | null
    isRevoked?: BoolFilter<"RefreshToken"> | boolean
    usedAt?: DateTimeNullableFilter<"RefreshToken"> | Date | string | null
    revokedAt?: DateTimeNullableFilter<"RefreshToken"> | Date | string | null
    expiresAt?: DateTimeFilter<"RefreshToken"> | Date | string
    createdAt?: DateTimeFilter<"RefreshToken"> | Date | string
  }

  export type OauthIdentityUpsertWithWhereUniqueWithoutUserInput = {
    where: OauthIdentityWhereUniqueInput
    update: XOR<OauthIdentityUpdateWithoutUserInput, OauthIdentityUncheckedUpdateWithoutUserInput>
    create: XOR<OauthIdentityCreateWithoutUserInput, OauthIdentityUncheckedCreateWithoutUserInput>
  }

  export type OauthIdentityUpdateWithWhereUniqueWithoutUserInput = {
    where: OauthIdentityWhereUniqueInput
    data: XOR<OauthIdentityUpdateWithoutUserInput, OauthIdentityUncheckedUpdateWithoutUserInput>
  }

  export type OauthIdentityUpdateManyWithWhereWithoutUserInput = {
    where: OauthIdentityScalarWhereInput
    data: XOR<OauthIdentityUpdateManyMutationInput, OauthIdentityUncheckedUpdateManyWithoutUserInput>
  }

  export type OauthIdentityScalarWhereInput = {
    AND?: OauthIdentityScalarWhereInput | OauthIdentityScalarWhereInput[]
    OR?: OauthIdentityScalarWhereInput[]
    NOT?: OauthIdentityScalarWhereInput | OauthIdentityScalarWhereInput[]
    id?: UuidFilter<"OauthIdentity"> | string
    userId?: UuidFilter<"OauthIdentity"> | string
    provider?: EnumOauthProviderFilter<"OauthIdentity"> | $Enums.OauthProvider
    providerUserId?: StringFilter<"OauthIdentity"> | string
    googleSub?: StringNullableFilter<"OauthIdentity"> | string | null
    providerEmail?: StringFilter<"OauthIdentity"> | string
    providerEmailVerified?: BoolFilter<"OauthIdentity"> | boolean
    providerName?: StringNullableFilter<"OauthIdentity"> | string | null
    linkedVia?: EnumOauthLinkMethodFilter<"OauthIdentity"> | $Enums.OauthLinkMethod
    lastUsedAt?: DateTimeFilter<"OauthIdentity"> | Date | string
    createdAt?: DateTimeFilter<"OauthIdentity"> | Date | string
    updatedAt?: DateTimeFilter<"OauthIdentity"> | Date | string
  }

  export type AuthAuditLogUpsertWithWhereUniqueWithoutUserInput = {
    where: AuthAuditLogWhereUniqueInput
    update: XOR<AuthAuditLogUpdateWithoutUserInput, AuthAuditLogUncheckedUpdateWithoutUserInput>
    create: XOR<AuthAuditLogCreateWithoutUserInput, AuthAuditLogUncheckedCreateWithoutUserInput>
  }

  export type AuthAuditLogUpdateWithWhereUniqueWithoutUserInput = {
    where: AuthAuditLogWhereUniqueInput
    data: XOR<AuthAuditLogUpdateWithoutUserInput, AuthAuditLogUncheckedUpdateWithoutUserInput>
  }

  export type AuthAuditLogUpdateManyWithWhereWithoutUserInput = {
    where: AuthAuditLogScalarWhereInput
    data: XOR<AuthAuditLogUpdateManyMutationInput, AuthAuditLogUncheckedUpdateManyWithoutUserInput>
  }

  export type AuthAuditLogScalarWhereInput = {
    AND?: AuthAuditLogScalarWhereInput | AuthAuditLogScalarWhereInput[]
    OR?: AuthAuditLogScalarWhereInput[]
    NOT?: AuthAuditLogScalarWhereInput | AuthAuditLogScalarWhereInput[]
    id?: UuidFilter<"AuthAuditLog"> | string
    userId?: UuidNullableFilter<"AuthAuditLog"> | string | null
    emailAttempted?: StringNullableFilter<"AuthAuditLog"> | string | null
    eventType?: EnumSecurityEventTypeFilter<"AuthAuditLog"> | $Enums.SecurityEventType
    flowIntent?: EnumAuthFlowIntentNullableFilter<"AuthAuditLog"> | $Enums.AuthFlowIntent | null
    nginxRequestId?: StringNullableFilter<"AuthAuditLog"> | string | null
    clientIp?: StringFilter<"AuthAuditLog"> | string
    deviceFingerprintHash?: StringNullableFilter<"AuthAuditLog"> | string | null
    userAgent?: StringNullableFilter<"AuthAuditLog"> | string | null
    metadata?: JsonNullableFilter<"AuthAuditLog">
    createdAt?: DateTimeFilter<"AuthAuditLog"> | Date | string
  }

  export type PasswordResetTokenUpsertWithWhereUniqueWithoutUserInput = {
    where: PasswordResetTokenWhereUniqueInput
    update: XOR<PasswordResetTokenUpdateWithoutUserInput, PasswordResetTokenUncheckedUpdateWithoutUserInput>
    create: XOR<PasswordResetTokenCreateWithoutUserInput, PasswordResetTokenUncheckedCreateWithoutUserInput>
  }

  export type PasswordResetTokenUpdateWithWhereUniqueWithoutUserInput = {
    where: PasswordResetTokenWhereUniqueInput
    data: XOR<PasswordResetTokenUpdateWithoutUserInput, PasswordResetTokenUncheckedUpdateWithoutUserInput>
  }

  export type PasswordResetTokenUpdateManyWithWhereWithoutUserInput = {
    where: PasswordResetTokenScalarWhereInput
    data: XOR<PasswordResetTokenUpdateManyMutationInput, PasswordResetTokenUncheckedUpdateManyWithoutUserInput>
  }

  export type PasswordResetTokenScalarWhereInput = {
    AND?: PasswordResetTokenScalarWhereInput | PasswordResetTokenScalarWhereInput[]
    OR?: PasswordResetTokenScalarWhereInput[]
    NOT?: PasswordResetTokenScalarWhereInput | PasswordResetTokenScalarWhereInput[]
    id?: UuidFilter<"PasswordResetToken"> | string
    userId?: UuidFilter<"PasswordResetToken"> | string
    otpChallengeId?: UuidFilter<"PasswordResetToken"> | string
    tokenHash?: StringFilter<"PasswordResetToken"> | string
    expiresAt?: DateTimeFilter<"PasswordResetToken"> | Date | string
    usedAt?: DateTimeNullableFilter<"PasswordResetToken"> | Date | string | null
    revokedAt?: DateTimeNullableFilter<"PasswordResetToken"> | Date | string | null
    createdAt?: DateTimeFilter<"PasswordResetToken"> | Date | string
  }

  export type IdentifierCreateWithoutSignupRiskEvaluationsInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    image?: string | null
    role?: $Enums.UserRole
    isVerified?: boolean
    emailVerifiedAt?: Date | string | null
    phoneNumber?: string | null
    phoneVerifiedAt?: Date | string | null
    accountStatus?: $Enums.AuthAccountStatus
    passwordChangedAt?: Date | string | null
    suspendedAt?: Date | string | null
    suspensionReason?: string | null
    blockedAt?: Date | string | null
    blockedReason?: string | null
    deletedAt?: Date | string | null
    mfaFailedAttempts?: number
    mfaLastFailedAt?: Date | string | null
    mfaLockedUntil?: Date | string | null
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    otpChallenges?: OtpChallengeCreateNestedManyWithoutUserInput
    trustedDevices?: TrustedDeviceCreateNestedManyWithoutUserInput
    sessions?: UserSessionCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenCreateNestedManyWithoutUserInput
    oauthIdentities?: OauthIdentityCreateNestedManyWithoutUserInput
    authAuditLogs?: AuthAuditLogCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
  }

  export type IdentifierUncheckedCreateWithoutSignupRiskEvaluationsInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    image?: string | null
    role?: $Enums.UserRole
    isVerified?: boolean
    emailVerifiedAt?: Date | string | null
    phoneNumber?: string | null
    phoneVerifiedAt?: Date | string | null
    accountStatus?: $Enums.AuthAccountStatus
    passwordChangedAt?: Date | string | null
    suspendedAt?: Date | string | null
    suspensionReason?: string | null
    blockedAt?: Date | string | null
    blockedReason?: string | null
    deletedAt?: Date | string | null
    mfaFailedAttempts?: number
    mfaLastFailedAt?: Date | string | null
    mfaLockedUntil?: Date | string | null
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    otpChallenges?: OtpChallengeUncheckedCreateNestedManyWithoutUserInput
    trustedDevices?: TrustedDeviceUncheckedCreateNestedManyWithoutUserInput
    sessions?: UserSessionUncheckedCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    oauthIdentities?: OauthIdentityUncheckedCreateNestedManyWithoutUserInput
    authAuditLogs?: AuthAuditLogUncheckedCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type IdentifierCreateOrConnectWithoutSignupRiskEvaluationsInput = {
    where: IdentifierWhereUniqueInput
    create: XOR<IdentifierCreateWithoutSignupRiskEvaluationsInput, IdentifierUncheckedCreateWithoutSignupRiskEvaluationsInput>
  }

  export type OtpChallengeCreateWithoutRiskEvaluationsInput = {
    id?: string
    emailNormalized: string
    purpose: $Enums.OtpPurpose
    originatingFlow: $Enums.OtpOriginatingFlow
    originatingFlowIntent: $Enums.AuthFlowIntent
    otpHash: string
    attempts?: number
    maxAttempts?: number
    isLocked?: boolean
    pendingOauthProvider?: $Enums.OauthProvider | null
    pendingOauthSub?: string | null
    pendingOauthName?: string | null
    requestIp: string
    deviceFingerprintHash: string
    expiresAt: Date | string
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    createdAt?: Date | string
    user?: IdentifierCreateNestedOneWithoutOtpChallengesInput
    passwordResetToken?: PasswordResetTokenCreateNestedOneWithoutOtpChallengeInput
  }

  export type OtpChallengeUncheckedCreateWithoutRiskEvaluationsInput = {
    id?: string
    userId?: string | null
    emailNormalized: string
    purpose: $Enums.OtpPurpose
    originatingFlow: $Enums.OtpOriginatingFlow
    originatingFlowIntent: $Enums.AuthFlowIntent
    otpHash: string
    attempts?: number
    maxAttempts?: number
    isLocked?: boolean
    pendingOauthProvider?: $Enums.OauthProvider | null
    pendingOauthSub?: string | null
    pendingOauthName?: string | null
    requestIp: string
    deviceFingerprintHash: string
    expiresAt: Date | string
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    createdAt?: Date | string
    passwordResetToken?: PasswordResetTokenUncheckedCreateNestedOneWithoutOtpChallengeInput
  }

  export type OtpChallengeCreateOrConnectWithoutRiskEvaluationsInput = {
    where: OtpChallengeWhereUniqueInput
    create: XOR<OtpChallengeCreateWithoutRiskEvaluationsInput, OtpChallengeUncheckedCreateWithoutRiskEvaluationsInput>
  }

  export type OauthPkceStateCreateWithoutRiskEvaluationInput = {
    id?: string
    stateHash: string
    codeVerifierEncrypted: string
    codeChallenge: string
    codeChallengeMethod?: string
    flowIntent: $Enums.AuthFlowIntent
    wasRiskChecked?: boolean
    redirectUri: string
    clientIp: string
    deviceFingerprintHash: string
    userAgent: string
    expiresAt: Date | string
    consumedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type OauthPkceStateUncheckedCreateWithoutRiskEvaluationInput = {
    id?: string
    stateHash: string
    codeVerifierEncrypted: string
    codeChallenge: string
    codeChallengeMethod?: string
    flowIntent: $Enums.AuthFlowIntent
    wasRiskChecked?: boolean
    redirectUri: string
    clientIp: string
    deviceFingerprintHash: string
    userAgent: string
    expiresAt: Date | string
    consumedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type OauthPkceStateCreateOrConnectWithoutRiskEvaluationInput = {
    where: OauthPkceStateWhereUniqueInput
    create: XOR<OauthPkceStateCreateWithoutRiskEvaluationInput, OauthPkceStateUncheckedCreateWithoutRiskEvaluationInput>
  }

  export type OauthPkceStateCreateManyRiskEvaluationInputEnvelope = {
    data: OauthPkceStateCreateManyRiskEvaluationInput | OauthPkceStateCreateManyRiskEvaluationInput[]
    skipDuplicates?: boolean
  }

  export type IdentifierUpsertWithoutSignupRiskEvaluationsInput = {
    update: XOR<IdentifierUpdateWithoutSignupRiskEvaluationsInput, IdentifierUncheckedUpdateWithoutSignupRiskEvaluationsInput>
    create: XOR<IdentifierCreateWithoutSignupRiskEvaluationsInput, IdentifierUncheckedCreateWithoutSignupRiskEvaluationsInput>
    where?: IdentifierWhereInput
  }

  export type IdentifierUpdateToOneWithWhereWithoutSignupRiskEvaluationsInput = {
    where?: IdentifierWhereInput
    data: XOR<IdentifierUpdateWithoutSignupRiskEvaluationsInput, IdentifierUncheckedUpdateWithoutSignupRiskEvaluationsInput>
  }

  export type IdentifierUpdateWithoutSignupRiskEvaluationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accountStatus?: EnumAuthAccountStatusFieldUpdateOperationsInput | $Enums.AuthAccountStatus
    passwordChangedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspendedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspensionReason?: NullableStringFieldUpdateOperationsInput | string | null
    blockedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    blockedReason?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaFailedAttempts?: IntFieldUpdateOperationsInput | number
    mfaLastFailedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaLockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    otpChallenges?: OtpChallengeUpdateManyWithoutUserNestedInput
    trustedDevices?: TrustedDeviceUpdateManyWithoutUserNestedInput
    sessions?: UserSessionUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUpdateManyWithoutUserNestedInput
    oauthIdentities?: OauthIdentityUpdateManyWithoutUserNestedInput
    authAuditLogs?: AuthAuditLogUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
  }

  export type IdentifierUncheckedUpdateWithoutSignupRiskEvaluationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accountStatus?: EnumAuthAccountStatusFieldUpdateOperationsInput | $Enums.AuthAccountStatus
    passwordChangedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspendedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspensionReason?: NullableStringFieldUpdateOperationsInput | string | null
    blockedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    blockedReason?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaFailedAttempts?: IntFieldUpdateOperationsInput | number
    mfaLastFailedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaLockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    otpChallenges?: OtpChallengeUncheckedUpdateManyWithoutUserNestedInput
    trustedDevices?: TrustedDeviceUncheckedUpdateManyWithoutUserNestedInput
    sessions?: UserSessionUncheckedUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    oauthIdentities?: OauthIdentityUncheckedUpdateManyWithoutUserNestedInput
    authAuditLogs?: AuthAuditLogUncheckedUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type OtpChallengeUpsertWithoutRiskEvaluationsInput = {
    update: XOR<OtpChallengeUpdateWithoutRiskEvaluationsInput, OtpChallengeUncheckedUpdateWithoutRiskEvaluationsInput>
    create: XOR<OtpChallengeCreateWithoutRiskEvaluationsInput, OtpChallengeUncheckedCreateWithoutRiskEvaluationsInput>
    where?: OtpChallengeWhereInput
  }

  export type OtpChallengeUpdateToOneWithWhereWithoutRiskEvaluationsInput = {
    where?: OtpChallengeWhereInput
    data: XOR<OtpChallengeUpdateWithoutRiskEvaluationsInput, OtpChallengeUncheckedUpdateWithoutRiskEvaluationsInput>
  }

  export type OtpChallengeUpdateWithoutRiskEvaluationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    emailNormalized?: StringFieldUpdateOperationsInput | string
    purpose?: EnumOtpPurposeFieldUpdateOperationsInput | $Enums.OtpPurpose
    originatingFlow?: EnumOtpOriginatingFlowFieldUpdateOperationsInput | $Enums.OtpOriginatingFlow
    originatingFlowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    otpHash?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    maxAttempts?: IntFieldUpdateOperationsInput | number
    isLocked?: BoolFieldUpdateOperationsInput | boolean
    pendingOauthProvider?: NullableEnumOauthProviderFieldUpdateOperationsInput | $Enums.OauthProvider | null
    pendingOauthSub?: NullableStringFieldUpdateOperationsInput | string | null
    pendingOauthName?: NullableStringFieldUpdateOperationsInput | string | null
    requestIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: IdentifierUpdateOneWithoutOtpChallengesNestedInput
    passwordResetToken?: PasswordResetTokenUpdateOneWithoutOtpChallengeNestedInput
  }

  export type OtpChallengeUncheckedUpdateWithoutRiskEvaluationsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    emailNormalized?: StringFieldUpdateOperationsInput | string
    purpose?: EnumOtpPurposeFieldUpdateOperationsInput | $Enums.OtpPurpose
    originatingFlow?: EnumOtpOriginatingFlowFieldUpdateOperationsInput | $Enums.OtpOriginatingFlow
    originatingFlowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    otpHash?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    maxAttempts?: IntFieldUpdateOperationsInput | number
    isLocked?: BoolFieldUpdateOperationsInput | boolean
    pendingOauthProvider?: NullableEnumOauthProviderFieldUpdateOperationsInput | $Enums.OauthProvider | null
    pendingOauthSub?: NullableStringFieldUpdateOperationsInput | string | null
    pendingOauthName?: NullableStringFieldUpdateOperationsInput | string | null
    requestIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    passwordResetToken?: PasswordResetTokenUncheckedUpdateOneWithoutOtpChallengeNestedInput
  }

  export type OauthPkceStateUpsertWithWhereUniqueWithoutRiskEvaluationInput = {
    where: OauthPkceStateWhereUniqueInput
    update: XOR<OauthPkceStateUpdateWithoutRiskEvaluationInput, OauthPkceStateUncheckedUpdateWithoutRiskEvaluationInput>
    create: XOR<OauthPkceStateCreateWithoutRiskEvaluationInput, OauthPkceStateUncheckedCreateWithoutRiskEvaluationInput>
  }

  export type OauthPkceStateUpdateWithWhereUniqueWithoutRiskEvaluationInput = {
    where: OauthPkceStateWhereUniqueInput
    data: XOR<OauthPkceStateUpdateWithoutRiskEvaluationInput, OauthPkceStateUncheckedUpdateWithoutRiskEvaluationInput>
  }

  export type OauthPkceStateUpdateManyWithWhereWithoutRiskEvaluationInput = {
    where: OauthPkceStateScalarWhereInput
    data: XOR<OauthPkceStateUpdateManyMutationInput, OauthPkceStateUncheckedUpdateManyWithoutRiskEvaluationInput>
  }

  export type OauthPkceStateScalarWhereInput = {
    AND?: OauthPkceStateScalarWhereInput | OauthPkceStateScalarWhereInput[]
    OR?: OauthPkceStateScalarWhereInput[]
    NOT?: OauthPkceStateScalarWhereInput | OauthPkceStateScalarWhereInput[]
    id?: UuidFilter<"OauthPkceState"> | string
    stateHash?: StringFilter<"OauthPkceState"> | string
    codeVerifierEncrypted?: StringFilter<"OauthPkceState"> | string
    codeChallenge?: StringFilter<"OauthPkceState"> | string
    codeChallengeMethod?: StringFilter<"OauthPkceState"> | string
    flowIntent?: EnumAuthFlowIntentFilter<"OauthPkceState"> | $Enums.AuthFlowIntent
    wasRiskChecked?: BoolFilter<"OauthPkceState"> | boolean
    riskEvaluationId?: UuidNullableFilter<"OauthPkceState"> | string | null
    redirectUri?: StringFilter<"OauthPkceState"> | string
    clientIp?: StringFilter<"OauthPkceState"> | string
    deviceFingerprintHash?: StringFilter<"OauthPkceState"> | string
    userAgent?: StringFilter<"OauthPkceState"> | string
    expiresAt?: DateTimeFilter<"OauthPkceState"> | Date | string
    consumedAt?: DateTimeNullableFilter<"OauthPkceState"> | Date | string | null
    createdAt?: DateTimeFilter<"OauthPkceState"> | Date | string
  }

  export type IdentifierCreateWithoutOtpChallengesInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    image?: string | null
    role?: $Enums.UserRole
    isVerified?: boolean
    emailVerifiedAt?: Date | string | null
    phoneNumber?: string | null
    phoneVerifiedAt?: Date | string | null
    accountStatus?: $Enums.AuthAccountStatus
    passwordChangedAt?: Date | string | null
    suspendedAt?: Date | string | null
    suspensionReason?: string | null
    blockedAt?: Date | string | null
    blockedReason?: string | null
    deletedAt?: Date | string | null
    mfaFailedAttempts?: number
    mfaLastFailedAt?: Date | string | null
    mfaLockedUntil?: Date | string | null
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    signupRiskEvaluations?: SignupRiskEvaluationCreateNestedManyWithoutUserInput
    trustedDevices?: TrustedDeviceCreateNestedManyWithoutUserInput
    sessions?: UserSessionCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenCreateNestedManyWithoutUserInput
    oauthIdentities?: OauthIdentityCreateNestedManyWithoutUserInput
    authAuditLogs?: AuthAuditLogCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
  }

  export type IdentifierUncheckedCreateWithoutOtpChallengesInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    image?: string | null
    role?: $Enums.UserRole
    isVerified?: boolean
    emailVerifiedAt?: Date | string | null
    phoneNumber?: string | null
    phoneVerifiedAt?: Date | string | null
    accountStatus?: $Enums.AuthAccountStatus
    passwordChangedAt?: Date | string | null
    suspendedAt?: Date | string | null
    suspensionReason?: string | null
    blockedAt?: Date | string | null
    blockedReason?: string | null
    deletedAt?: Date | string | null
    mfaFailedAttempts?: number
    mfaLastFailedAt?: Date | string | null
    mfaLockedUntil?: Date | string | null
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUncheckedCreateNestedManyWithoutUserInput
    trustedDevices?: TrustedDeviceUncheckedCreateNestedManyWithoutUserInput
    sessions?: UserSessionUncheckedCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    oauthIdentities?: OauthIdentityUncheckedCreateNestedManyWithoutUserInput
    authAuditLogs?: AuthAuditLogUncheckedCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type IdentifierCreateOrConnectWithoutOtpChallengesInput = {
    where: IdentifierWhereUniqueInput
    create: XOR<IdentifierCreateWithoutOtpChallengesInput, IdentifierUncheckedCreateWithoutOtpChallengesInput>
  }

  export type SignupRiskEvaluationCreateWithoutRiskOtpChallengeInput = {
    id?: string
    emailNormalized?: string | null
    flowIntent: $Enums.AuthFlowIntent
    edgeRequestId: string
    wafBotScore?: number | null
    wafBotSignals?: SignupRiskEvaluationCreatewafBotSignalsInput | string[]
    wafIpReputation?: string | null
    wafSecurityAction: $Enums.WafSecurityAction
    wafChallengeType?: $Enums.WafChallengeType | null
    wafChallengeStatus?: $Enums.WafChallengeStatus
    wafRateLimitTriggered?: boolean
    nginxRequestId: string
    clientIp: string
    peerIp: string
    requestMethod: string
    requestUri: string
    connectionConcurrency?: number | null
    connectionLimitStatus: $Enums.NginxLimitStatus
    localRateLimitOutcome: $Enums.NginxLimitStatus
    gatewayRequestId: string
    gatewayRateLimitStatus: $Enums.GatewayDecisionStatus
    gatewayPolicyStatus: $Enums.GatewayPolicyStatus
    upstreamService?: string
    deviceFingerprintHash: string
    userAgent: string
    coarseLocation?: string | null
    isDisposableEmail?: boolean
    isRateOrSubnetSurge?: boolean
    totalRiskScore: number
    decision: $Enums.RiskDecision
    riskOtpPassed?: boolean | null
    createdAt?: Date | string
    user?: IdentifierCreateNestedOneWithoutSignupRiskEvaluationsInput
    oauthPkceStates?: OauthPkceStateCreateNestedManyWithoutRiskEvaluationInput
  }

  export type SignupRiskEvaluationUncheckedCreateWithoutRiskOtpChallengeInput = {
    id?: string
    userId?: string | null
    emailNormalized?: string | null
    flowIntent: $Enums.AuthFlowIntent
    edgeRequestId: string
    wafBotScore?: number | null
    wafBotSignals?: SignupRiskEvaluationCreatewafBotSignalsInput | string[]
    wafIpReputation?: string | null
    wafSecurityAction: $Enums.WafSecurityAction
    wafChallengeType?: $Enums.WafChallengeType | null
    wafChallengeStatus?: $Enums.WafChallengeStatus
    wafRateLimitTriggered?: boolean
    nginxRequestId: string
    clientIp: string
    peerIp: string
    requestMethod: string
    requestUri: string
    connectionConcurrency?: number | null
    connectionLimitStatus: $Enums.NginxLimitStatus
    localRateLimitOutcome: $Enums.NginxLimitStatus
    gatewayRequestId: string
    gatewayRateLimitStatus: $Enums.GatewayDecisionStatus
    gatewayPolicyStatus: $Enums.GatewayPolicyStatus
    upstreamService?: string
    deviceFingerprintHash: string
    userAgent: string
    coarseLocation?: string | null
    isDisposableEmail?: boolean
    isRateOrSubnetSurge?: boolean
    totalRiskScore: number
    decision: $Enums.RiskDecision
    riskOtpPassed?: boolean | null
    createdAt?: Date | string
    oauthPkceStates?: OauthPkceStateUncheckedCreateNestedManyWithoutRiskEvaluationInput
  }

  export type SignupRiskEvaluationCreateOrConnectWithoutRiskOtpChallengeInput = {
    where: SignupRiskEvaluationWhereUniqueInput
    create: XOR<SignupRiskEvaluationCreateWithoutRiskOtpChallengeInput, SignupRiskEvaluationUncheckedCreateWithoutRiskOtpChallengeInput>
  }

  export type SignupRiskEvaluationCreateManyRiskOtpChallengeInputEnvelope = {
    data: SignupRiskEvaluationCreateManyRiskOtpChallengeInput | SignupRiskEvaluationCreateManyRiskOtpChallengeInput[]
    skipDuplicates?: boolean
  }

  export type PasswordResetTokenCreateWithoutOtpChallengeInput = {
    id?: string
    tokenHash: string
    expiresAt: Date | string
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    createdAt?: Date | string
    user: IdentifierCreateNestedOneWithoutPasswordResetTokensInput
  }

  export type PasswordResetTokenUncheckedCreateWithoutOtpChallengeInput = {
    id?: string
    userId: string
    tokenHash: string
    expiresAt: Date | string
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type PasswordResetTokenCreateOrConnectWithoutOtpChallengeInput = {
    where: PasswordResetTokenWhereUniqueInput
    create: XOR<PasswordResetTokenCreateWithoutOtpChallengeInput, PasswordResetTokenUncheckedCreateWithoutOtpChallengeInput>
  }

  export type IdentifierUpsertWithoutOtpChallengesInput = {
    update: XOR<IdentifierUpdateWithoutOtpChallengesInput, IdentifierUncheckedUpdateWithoutOtpChallengesInput>
    create: XOR<IdentifierCreateWithoutOtpChallengesInput, IdentifierUncheckedCreateWithoutOtpChallengesInput>
    where?: IdentifierWhereInput
  }

  export type IdentifierUpdateToOneWithWhereWithoutOtpChallengesInput = {
    where?: IdentifierWhereInput
    data: XOR<IdentifierUpdateWithoutOtpChallengesInput, IdentifierUncheckedUpdateWithoutOtpChallengesInput>
  }

  export type IdentifierUpdateWithoutOtpChallengesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accountStatus?: EnumAuthAccountStatusFieldUpdateOperationsInput | $Enums.AuthAccountStatus
    passwordChangedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspendedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspensionReason?: NullableStringFieldUpdateOperationsInput | string | null
    blockedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    blockedReason?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaFailedAttempts?: IntFieldUpdateOperationsInput | number
    mfaLastFailedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaLockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUpdateManyWithoutUserNestedInput
    trustedDevices?: TrustedDeviceUpdateManyWithoutUserNestedInput
    sessions?: UserSessionUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUpdateManyWithoutUserNestedInput
    oauthIdentities?: OauthIdentityUpdateManyWithoutUserNestedInput
    authAuditLogs?: AuthAuditLogUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
  }

  export type IdentifierUncheckedUpdateWithoutOtpChallengesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accountStatus?: EnumAuthAccountStatusFieldUpdateOperationsInput | $Enums.AuthAccountStatus
    passwordChangedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspendedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspensionReason?: NullableStringFieldUpdateOperationsInput | string | null
    blockedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    blockedReason?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaFailedAttempts?: IntFieldUpdateOperationsInput | number
    mfaLastFailedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaLockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUncheckedUpdateManyWithoutUserNestedInput
    trustedDevices?: TrustedDeviceUncheckedUpdateManyWithoutUserNestedInput
    sessions?: UserSessionUncheckedUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    oauthIdentities?: OauthIdentityUncheckedUpdateManyWithoutUserNestedInput
    authAuditLogs?: AuthAuditLogUncheckedUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type SignupRiskEvaluationUpsertWithWhereUniqueWithoutRiskOtpChallengeInput = {
    where: SignupRiskEvaluationWhereUniqueInput
    update: XOR<SignupRiskEvaluationUpdateWithoutRiskOtpChallengeInput, SignupRiskEvaluationUncheckedUpdateWithoutRiskOtpChallengeInput>
    create: XOR<SignupRiskEvaluationCreateWithoutRiskOtpChallengeInput, SignupRiskEvaluationUncheckedCreateWithoutRiskOtpChallengeInput>
  }

  export type SignupRiskEvaluationUpdateWithWhereUniqueWithoutRiskOtpChallengeInput = {
    where: SignupRiskEvaluationWhereUniqueInput
    data: XOR<SignupRiskEvaluationUpdateWithoutRiskOtpChallengeInput, SignupRiskEvaluationUncheckedUpdateWithoutRiskOtpChallengeInput>
  }

  export type SignupRiskEvaluationUpdateManyWithWhereWithoutRiskOtpChallengeInput = {
    where: SignupRiskEvaluationScalarWhereInput
    data: XOR<SignupRiskEvaluationUpdateManyMutationInput, SignupRiskEvaluationUncheckedUpdateManyWithoutRiskOtpChallengeInput>
  }

  export type PasswordResetTokenUpsertWithoutOtpChallengeInput = {
    update: XOR<PasswordResetTokenUpdateWithoutOtpChallengeInput, PasswordResetTokenUncheckedUpdateWithoutOtpChallengeInput>
    create: XOR<PasswordResetTokenCreateWithoutOtpChallengeInput, PasswordResetTokenUncheckedCreateWithoutOtpChallengeInput>
    where?: PasswordResetTokenWhereInput
  }

  export type PasswordResetTokenUpdateToOneWithWhereWithoutOtpChallengeInput = {
    where?: PasswordResetTokenWhereInput
    data: XOR<PasswordResetTokenUpdateWithoutOtpChallengeInput, PasswordResetTokenUncheckedUpdateWithoutOtpChallengeInput>
  }

  export type PasswordResetTokenUpdateWithoutOtpChallengeInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: IdentifierUpdateOneRequiredWithoutPasswordResetTokensNestedInput
  }

  export type PasswordResetTokenUncheckedUpdateWithoutOtpChallengeInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IdentifierCreateWithoutPasswordResetTokensInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    image?: string | null
    role?: $Enums.UserRole
    isVerified?: boolean
    emailVerifiedAt?: Date | string | null
    phoneNumber?: string | null
    phoneVerifiedAt?: Date | string | null
    accountStatus?: $Enums.AuthAccountStatus
    passwordChangedAt?: Date | string | null
    suspendedAt?: Date | string | null
    suspensionReason?: string | null
    blockedAt?: Date | string | null
    blockedReason?: string | null
    deletedAt?: Date | string | null
    mfaFailedAttempts?: number
    mfaLastFailedAt?: Date | string | null
    mfaLockedUntil?: Date | string | null
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    signupRiskEvaluations?: SignupRiskEvaluationCreateNestedManyWithoutUserInput
    otpChallenges?: OtpChallengeCreateNestedManyWithoutUserInput
    trustedDevices?: TrustedDeviceCreateNestedManyWithoutUserInput
    sessions?: UserSessionCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenCreateNestedManyWithoutUserInput
    oauthIdentities?: OauthIdentityCreateNestedManyWithoutUserInput
    authAuditLogs?: AuthAuditLogCreateNestedManyWithoutUserInput
  }

  export type IdentifierUncheckedCreateWithoutPasswordResetTokensInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    image?: string | null
    role?: $Enums.UserRole
    isVerified?: boolean
    emailVerifiedAt?: Date | string | null
    phoneNumber?: string | null
    phoneVerifiedAt?: Date | string | null
    accountStatus?: $Enums.AuthAccountStatus
    passwordChangedAt?: Date | string | null
    suspendedAt?: Date | string | null
    suspensionReason?: string | null
    blockedAt?: Date | string | null
    blockedReason?: string | null
    deletedAt?: Date | string | null
    mfaFailedAttempts?: number
    mfaLastFailedAt?: Date | string | null
    mfaLockedUntil?: Date | string | null
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUncheckedCreateNestedManyWithoutUserInput
    otpChallenges?: OtpChallengeUncheckedCreateNestedManyWithoutUserInput
    trustedDevices?: TrustedDeviceUncheckedCreateNestedManyWithoutUserInput
    sessions?: UserSessionUncheckedCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    oauthIdentities?: OauthIdentityUncheckedCreateNestedManyWithoutUserInput
    authAuditLogs?: AuthAuditLogUncheckedCreateNestedManyWithoutUserInput
  }

  export type IdentifierCreateOrConnectWithoutPasswordResetTokensInput = {
    where: IdentifierWhereUniqueInput
    create: XOR<IdentifierCreateWithoutPasswordResetTokensInput, IdentifierUncheckedCreateWithoutPasswordResetTokensInput>
  }

  export type OtpChallengeCreateWithoutPasswordResetTokenInput = {
    id?: string
    emailNormalized: string
    purpose: $Enums.OtpPurpose
    originatingFlow: $Enums.OtpOriginatingFlow
    originatingFlowIntent: $Enums.AuthFlowIntent
    otpHash: string
    attempts?: number
    maxAttempts?: number
    isLocked?: boolean
    pendingOauthProvider?: $Enums.OauthProvider | null
    pendingOauthSub?: string | null
    pendingOauthName?: string | null
    requestIp: string
    deviceFingerprintHash: string
    expiresAt: Date | string
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    createdAt?: Date | string
    user?: IdentifierCreateNestedOneWithoutOtpChallengesInput
    riskEvaluations?: SignupRiskEvaluationCreateNestedManyWithoutRiskOtpChallengeInput
  }

  export type OtpChallengeUncheckedCreateWithoutPasswordResetTokenInput = {
    id?: string
    userId?: string | null
    emailNormalized: string
    purpose: $Enums.OtpPurpose
    originatingFlow: $Enums.OtpOriginatingFlow
    originatingFlowIntent: $Enums.AuthFlowIntent
    otpHash: string
    attempts?: number
    maxAttempts?: number
    isLocked?: boolean
    pendingOauthProvider?: $Enums.OauthProvider | null
    pendingOauthSub?: string | null
    pendingOauthName?: string | null
    requestIp: string
    deviceFingerprintHash: string
    expiresAt: Date | string
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    createdAt?: Date | string
    riskEvaluations?: SignupRiskEvaluationUncheckedCreateNestedManyWithoutRiskOtpChallengeInput
  }

  export type OtpChallengeCreateOrConnectWithoutPasswordResetTokenInput = {
    where: OtpChallengeWhereUniqueInput
    create: XOR<OtpChallengeCreateWithoutPasswordResetTokenInput, OtpChallengeUncheckedCreateWithoutPasswordResetTokenInput>
  }

  export type IdentifierUpsertWithoutPasswordResetTokensInput = {
    update: XOR<IdentifierUpdateWithoutPasswordResetTokensInput, IdentifierUncheckedUpdateWithoutPasswordResetTokensInput>
    create: XOR<IdentifierCreateWithoutPasswordResetTokensInput, IdentifierUncheckedCreateWithoutPasswordResetTokensInput>
    where?: IdentifierWhereInput
  }

  export type IdentifierUpdateToOneWithWhereWithoutPasswordResetTokensInput = {
    where?: IdentifierWhereInput
    data: XOR<IdentifierUpdateWithoutPasswordResetTokensInput, IdentifierUncheckedUpdateWithoutPasswordResetTokensInput>
  }

  export type IdentifierUpdateWithoutPasswordResetTokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accountStatus?: EnumAuthAccountStatusFieldUpdateOperationsInput | $Enums.AuthAccountStatus
    passwordChangedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspendedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspensionReason?: NullableStringFieldUpdateOperationsInput | string | null
    blockedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    blockedReason?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaFailedAttempts?: IntFieldUpdateOperationsInput | number
    mfaLastFailedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaLockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUpdateManyWithoutUserNestedInput
    otpChallenges?: OtpChallengeUpdateManyWithoutUserNestedInput
    trustedDevices?: TrustedDeviceUpdateManyWithoutUserNestedInput
    sessions?: UserSessionUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUpdateManyWithoutUserNestedInput
    oauthIdentities?: OauthIdentityUpdateManyWithoutUserNestedInput
    authAuditLogs?: AuthAuditLogUpdateManyWithoutUserNestedInput
  }

  export type IdentifierUncheckedUpdateWithoutPasswordResetTokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accountStatus?: EnumAuthAccountStatusFieldUpdateOperationsInput | $Enums.AuthAccountStatus
    passwordChangedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspendedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspensionReason?: NullableStringFieldUpdateOperationsInput | string | null
    blockedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    blockedReason?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaFailedAttempts?: IntFieldUpdateOperationsInput | number
    mfaLastFailedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaLockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUncheckedUpdateManyWithoutUserNestedInput
    otpChallenges?: OtpChallengeUncheckedUpdateManyWithoutUserNestedInput
    trustedDevices?: TrustedDeviceUncheckedUpdateManyWithoutUserNestedInput
    sessions?: UserSessionUncheckedUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    oauthIdentities?: OauthIdentityUncheckedUpdateManyWithoutUserNestedInput
    authAuditLogs?: AuthAuditLogUncheckedUpdateManyWithoutUserNestedInput
  }

  export type OtpChallengeUpsertWithoutPasswordResetTokenInput = {
    update: XOR<OtpChallengeUpdateWithoutPasswordResetTokenInput, OtpChallengeUncheckedUpdateWithoutPasswordResetTokenInput>
    create: XOR<OtpChallengeCreateWithoutPasswordResetTokenInput, OtpChallengeUncheckedCreateWithoutPasswordResetTokenInput>
    where?: OtpChallengeWhereInput
  }

  export type OtpChallengeUpdateToOneWithWhereWithoutPasswordResetTokenInput = {
    where?: OtpChallengeWhereInput
    data: XOR<OtpChallengeUpdateWithoutPasswordResetTokenInput, OtpChallengeUncheckedUpdateWithoutPasswordResetTokenInput>
  }

  export type OtpChallengeUpdateWithoutPasswordResetTokenInput = {
    id?: StringFieldUpdateOperationsInput | string
    emailNormalized?: StringFieldUpdateOperationsInput | string
    purpose?: EnumOtpPurposeFieldUpdateOperationsInput | $Enums.OtpPurpose
    originatingFlow?: EnumOtpOriginatingFlowFieldUpdateOperationsInput | $Enums.OtpOriginatingFlow
    originatingFlowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    otpHash?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    maxAttempts?: IntFieldUpdateOperationsInput | number
    isLocked?: BoolFieldUpdateOperationsInput | boolean
    pendingOauthProvider?: NullableEnumOauthProviderFieldUpdateOperationsInput | $Enums.OauthProvider | null
    pendingOauthSub?: NullableStringFieldUpdateOperationsInput | string | null
    pendingOauthName?: NullableStringFieldUpdateOperationsInput | string | null
    requestIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: IdentifierUpdateOneWithoutOtpChallengesNestedInput
    riskEvaluations?: SignupRiskEvaluationUpdateManyWithoutRiskOtpChallengeNestedInput
  }

  export type OtpChallengeUncheckedUpdateWithoutPasswordResetTokenInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    emailNormalized?: StringFieldUpdateOperationsInput | string
    purpose?: EnumOtpPurposeFieldUpdateOperationsInput | $Enums.OtpPurpose
    originatingFlow?: EnumOtpOriginatingFlowFieldUpdateOperationsInput | $Enums.OtpOriginatingFlow
    originatingFlowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    otpHash?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    maxAttempts?: IntFieldUpdateOperationsInput | number
    isLocked?: BoolFieldUpdateOperationsInput | boolean
    pendingOauthProvider?: NullableEnumOauthProviderFieldUpdateOperationsInput | $Enums.OauthProvider | null
    pendingOauthSub?: NullableStringFieldUpdateOperationsInput | string | null
    pendingOauthName?: NullableStringFieldUpdateOperationsInput | string | null
    requestIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    riskEvaluations?: SignupRiskEvaluationUncheckedUpdateManyWithoutRiskOtpChallengeNestedInput
  }

  export type IdentifierCreateWithoutTrustedDevicesInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    image?: string | null
    role?: $Enums.UserRole
    isVerified?: boolean
    emailVerifiedAt?: Date | string | null
    phoneNumber?: string | null
    phoneVerifiedAt?: Date | string | null
    accountStatus?: $Enums.AuthAccountStatus
    passwordChangedAt?: Date | string | null
    suspendedAt?: Date | string | null
    suspensionReason?: string | null
    blockedAt?: Date | string | null
    blockedReason?: string | null
    deletedAt?: Date | string | null
    mfaFailedAttempts?: number
    mfaLastFailedAt?: Date | string | null
    mfaLockedUntil?: Date | string | null
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    signupRiskEvaluations?: SignupRiskEvaluationCreateNestedManyWithoutUserInput
    otpChallenges?: OtpChallengeCreateNestedManyWithoutUserInput
    sessions?: UserSessionCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenCreateNestedManyWithoutUserInput
    oauthIdentities?: OauthIdentityCreateNestedManyWithoutUserInput
    authAuditLogs?: AuthAuditLogCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
  }

  export type IdentifierUncheckedCreateWithoutTrustedDevicesInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    image?: string | null
    role?: $Enums.UserRole
    isVerified?: boolean
    emailVerifiedAt?: Date | string | null
    phoneNumber?: string | null
    phoneVerifiedAt?: Date | string | null
    accountStatus?: $Enums.AuthAccountStatus
    passwordChangedAt?: Date | string | null
    suspendedAt?: Date | string | null
    suspensionReason?: string | null
    blockedAt?: Date | string | null
    blockedReason?: string | null
    deletedAt?: Date | string | null
    mfaFailedAttempts?: number
    mfaLastFailedAt?: Date | string | null
    mfaLockedUntil?: Date | string | null
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUncheckedCreateNestedManyWithoutUserInput
    otpChallenges?: OtpChallengeUncheckedCreateNestedManyWithoutUserInput
    sessions?: UserSessionUncheckedCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    oauthIdentities?: OauthIdentityUncheckedCreateNestedManyWithoutUserInput
    authAuditLogs?: AuthAuditLogUncheckedCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type IdentifierCreateOrConnectWithoutTrustedDevicesInput = {
    where: IdentifierWhereUniqueInput
    create: XOR<IdentifierCreateWithoutTrustedDevicesInput, IdentifierUncheckedCreateWithoutTrustedDevicesInput>
  }

  export type UserSessionCreateWithoutTrustedDeviceInput = {
    id?: string
    familyId?: string
    clientIp: string
    deviceFingerprintHash: string
    isActive?: boolean
    revokedAt?: Date | string | null
    revokeReason?: $Enums.SessionRevokeReason | null
    lastActiveAt?: Date | string
    expiresAt: Date | string
    createdAt?: Date | string
    user: IdentifierCreateNestedOneWithoutSessionsInput
    refreshTokens?: RefreshTokenCreateNestedManyWithoutSessionInput
  }

  export type UserSessionUncheckedCreateWithoutTrustedDeviceInput = {
    id?: string
    userId: string
    familyId?: string
    clientIp: string
    deviceFingerprintHash: string
    isActive?: boolean
    revokedAt?: Date | string | null
    revokeReason?: $Enums.SessionRevokeReason | null
    lastActiveAt?: Date | string
    expiresAt: Date | string
    createdAt?: Date | string
    refreshTokens?: RefreshTokenUncheckedCreateNestedManyWithoutSessionInput
  }

  export type UserSessionCreateOrConnectWithoutTrustedDeviceInput = {
    where: UserSessionWhereUniqueInput
    create: XOR<UserSessionCreateWithoutTrustedDeviceInput, UserSessionUncheckedCreateWithoutTrustedDeviceInput>
  }

  export type UserSessionCreateManyTrustedDeviceInputEnvelope = {
    data: UserSessionCreateManyTrustedDeviceInput | UserSessionCreateManyTrustedDeviceInput[]
    skipDuplicates?: boolean
  }

  export type IdentifierUpsertWithoutTrustedDevicesInput = {
    update: XOR<IdentifierUpdateWithoutTrustedDevicesInput, IdentifierUncheckedUpdateWithoutTrustedDevicesInput>
    create: XOR<IdentifierCreateWithoutTrustedDevicesInput, IdentifierUncheckedCreateWithoutTrustedDevicesInput>
    where?: IdentifierWhereInput
  }

  export type IdentifierUpdateToOneWithWhereWithoutTrustedDevicesInput = {
    where?: IdentifierWhereInput
    data: XOR<IdentifierUpdateWithoutTrustedDevicesInput, IdentifierUncheckedUpdateWithoutTrustedDevicesInput>
  }

  export type IdentifierUpdateWithoutTrustedDevicesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accountStatus?: EnumAuthAccountStatusFieldUpdateOperationsInput | $Enums.AuthAccountStatus
    passwordChangedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspendedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspensionReason?: NullableStringFieldUpdateOperationsInput | string | null
    blockedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    blockedReason?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaFailedAttempts?: IntFieldUpdateOperationsInput | number
    mfaLastFailedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaLockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUpdateManyWithoutUserNestedInput
    otpChallenges?: OtpChallengeUpdateManyWithoutUserNestedInput
    sessions?: UserSessionUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUpdateManyWithoutUserNestedInput
    oauthIdentities?: OauthIdentityUpdateManyWithoutUserNestedInput
    authAuditLogs?: AuthAuditLogUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
  }

  export type IdentifierUncheckedUpdateWithoutTrustedDevicesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accountStatus?: EnumAuthAccountStatusFieldUpdateOperationsInput | $Enums.AuthAccountStatus
    passwordChangedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspendedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspensionReason?: NullableStringFieldUpdateOperationsInput | string | null
    blockedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    blockedReason?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaFailedAttempts?: IntFieldUpdateOperationsInput | number
    mfaLastFailedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaLockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUncheckedUpdateManyWithoutUserNestedInput
    otpChallenges?: OtpChallengeUncheckedUpdateManyWithoutUserNestedInput
    sessions?: UserSessionUncheckedUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    oauthIdentities?: OauthIdentityUncheckedUpdateManyWithoutUserNestedInput
    authAuditLogs?: AuthAuditLogUncheckedUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type UserSessionUpsertWithWhereUniqueWithoutTrustedDeviceInput = {
    where: UserSessionWhereUniqueInput
    update: XOR<UserSessionUpdateWithoutTrustedDeviceInput, UserSessionUncheckedUpdateWithoutTrustedDeviceInput>
    create: XOR<UserSessionCreateWithoutTrustedDeviceInput, UserSessionUncheckedCreateWithoutTrustedDeviceInput>
  }

  export type UserSessionUpdateWithWhereUniqueWithoutTrustedDeviceInput = {
    where: UserSessionWhereUniqueInput
    data: XOR<UserSessionUpdateWithoutTrustedDeviceInput, UserSessionUncheckedUpdateWithoutTrustedDeviceInput>
  }

  export type UserSessionUpdateManyWithWhereWithoutTrustedDeviceInput = {
    where: UserSessionScalarWhereInput
    data: XOR<UserSessionUpdateManyMutationInput, UserSessionUncheckedUpdateManyWithoutTrustedDeviceInput>
  }

  export type IdentifierCreateWithoutSessionsInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    image?: string | null
    role?: $Enums.UserRole
    isVerified?: boolean
    emailVerifiedAt?: Date | string | null
    phoneNumber?: string | null
    phoneVerifiedAt?: Date | string | null
    accountStatus?: $Enums.AuthAccountStatus
    passwordChangedAt?: Date | string | null
    suspendedAt?: Date | string | null
    suspensionReason?: string | null
    blockedAt?: Date | string | null
    blockedReason?: string | null
    deletedAt?: Date | string | null
    mfaFailedAttempts?: number
    mfaLastFailedAt?: Date | string | null
    mfaLockedUntil?: Date | string | null
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    signupRiskEvaluations?: SignupRiskEvaluationCreateNestedManyWithoutUserInput
    otpChallenges?: OtpChallengeCreateNestedManyWithoutUserInput
    trustedDevices?: TrustedDeviceCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenCreateNestedManyWithoutUserInput
    oauthIdentities?: OauthIdentityCreateNestedManyWithoutUserInput
    authAuditLogs?: AuthAuditLogCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
  }

  export type IdentifierUncheckedCreateWithoutSessionsInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    image?: string | null
    role?: $Enums.UserRole
    isVerified?: boolean
    emailVerifiedAt?: Date | string | null
    phoneNumber?: string | null
    phoneVerifiedAt?: Date | string | null
    accountStatus?: $Enums.AuthAccountStatus
    passwordChangedAt?: Date | string | null
    suspendedAt?: Date | string | null
    suspensionReason?: string | null
    blockedAt?: Date | string | null
    blockedReason?: string | null
    deletedAt?: Date | string | null
    mfaFailedAttempts?: number
    mfaLastFailedAt?: Date | string | null
    mfaLockedUntil?: Date | string | null
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUncheckedCreateNestedManyWithoutUserInput
    otpChallenges?: OtpChallengeUncheckedCreateNestedManyWithoutUserInput
    trustedDevices?: TrustedDeviceUncheckedCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    oauthIdentities?: OauthIdentityUncheckedCreateNestedManyWithoutUserInput
    authAuditLogs?: AuthAuditLogUncheckedCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type IdentifierCreateOrConnectWithoutSessionsInput = {
    where: IdentifierWhereUniqueInput
    create: XOR<IdentifierCreateWithoutSessionsInput, IdentifierUncheckedCreateWithoutSessionsInput>
  }

  export type TrustedDeviceCreateWithoutSessionsInput = {
    id?: string
    deviceFingerprintHash: string
    browser?: string | null
    os?: string | null
    userAgent: string
    lastIp: string
    coarseLocation?: string | null
    isInitialSignupDevice?: boolean
    isRevoked?: boolean
    lastSeenAt?: Date | string
    trustedUntil: Date | string
    createdAt?: Date | string
    user: IdentifierCreateNestedOneWithoutTrustedDevicesInput
  }

  export type TrustedDeviceUncheckedCreateWithoutSessionsInput = {
    id?: string
    userId: string
    deviceFingerprintHash: string
    browser?: string | null
    os?: string | null
    userAgent: string
    lastIp: string
    coarseLocation?: string | null
    isInitialSignupDevice?: boolean
    isRevoked?: boolean
    lastSeenAt?: Date | string
    trustedUntil: Date | string
    createdAt?: Date | string
  }

  export type TrustedDeviceCreateOrConnectWithoutSessionsInput = {
    where: TrustedDeviceWhereUniqueInput
    create: XOR<TrustedDeviceCreateWithoutSessionsInput, TrustedDeviceUncheckedCreateWithoutSessionsInput>
  }

  export type RefreshTokenCreateWithoutSessionInput = {
    id?: string
    familyId: string
    tokenHash: string
    isRevoked?: boolean
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    expiresAt: Date | string
    createdAt?: Date | string
    user: IdentifierCreateNestedOneWithoutRefreshTokensInput
    parent?: RefreshTokenCreateNestedOneWithoutChildrenInput
    children?: RefreshTokenCreateNestedManyWithoutParentInput
  }

  export type RefreshTokenUncheckedCreateWithoutSessionInput = {
    id?: string
    userId: string
    familyId: string
    tokenHash: string
    parentTokenId?: string | null
    isRevoked?: boolean
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    expiresAt: Date | string
    createdAt?: Date | string
    children?: RefreshTokenUncheckedCreateNestedManyWithoutParentInput
  }

  export type RefreshTokenCreateOrConnectWithoutSessionInput = {
    where: RefreshTokenWhereUniqueInput
    create: XOR<RefreshTokenCreateWithoutSessionInput, RefreshTokenUncheckedCreateWithoutSessionInput>
  }

  export type RefreshTokenCreateManySessionInputEnvelope = {
    data: RefreshTokenCreateManySessionInput | RefreshTokenCreateManySessionInput[]
    skipDuplicates?: boolean
  }

  export type IdentifierUpsertWithoutSessionsInput = {
    update: XOR<IdentifierUpdateWithoutSessionsInput, IdentifierUncheckedUpdateWithoutSessionsInput>
    create: XOR<IdentifierCreateWithoutSessionsInput, IdentifierUncheckedCreateWithoutSessionsInput>
    where?: IdentifierWhereInput
  }

  export type IdentifierUpdateToOneWithWhereWithoutSessionsInput = {
    where?: IdentifierWhereInput
    data: XOR<IdentifierUpdateWithoutSessionsInput, IdentifierUncheckedUpdateWithoutSessionsInput>
  }

  export type IdentifierUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accountStatus?: EnumAuthAccountStatusFieldUpdateOperationsInput | $Enums.AuthAccountStatus
    passwordChangedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspendedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspensionReason?: NullableStringFieldUpdateOperationsInput | string | null
    blockedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    blockedReason?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaFailedAttempts?: IntFieldUpdateOperationsInput | number
    mfaLastFailedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaLockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUpdateManyWithoutUserNestedInput
    otpChallenges?: OtpChallengeUpdateManyWithoutUserNestedInput
    trustedDevices?: TrustedDeviceUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUpdateManyWithoutUserNestedInput
    oauthIdentities?: OauthIdentityUpdateManyWithoutUserNestedInput
    authAuditLogs?: AuthAuditLogUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
  }

  export type IdentifierUncheckedUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accountStatus?: EnumAuthAccountStatusFieldUpdateOperationsInput | $Enums.AuthAccountStatus
    passwordChangedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspendedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspensionReason?: NullableStringFieldUpdateOperationsInput | string | null
    blockedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    blockedReason?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaFailedAttempts?: IntFieldUpdateOperationsInput | number
    mfaLastFailedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaLockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUncheckedUpdateManyWithoutUserNestedInput
    otpChallenges?: OtpChallengeUncheckedUpdateManyWithoutUserNestedInput
    trustedDevices?: TrustedDeviceUncheckedUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    oauthIdentities?: OauthIdentityUncheckedUpdateManyWithoutUserNestedInput
    authAuditLogs?: AuthAuditLogUncheckedUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type TrustedDeviceUpsertWithoutSessionsInput = {
    update: XOR<TrustedDeviceUpdateWithoutSessionsInput, TrustedDeviceUncheckedUpdateWithoutSessionsInput>
    create: XOR<TrustedDeviceCreateWithoutSessionsInput, TrustedDeviceUncheckedCreateWithoutSessionsInput>
    where?: TrustedDeviceWhereInput
  }

  export type TrustedDeviceUpdateToOneWithWhereWithoutSessionsInput = {
    where?: TrustedDeviceWhereInput
    data: XOR<TrustedDeviceUpdateWithoutSessionsInput, TrustedDeviceUncheckedUpdateWithoutSessionsInput>
  }

  export type TrustedDeviceUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    browser?: NullableStringFieldUpdateOperationsInput | string | null
    os?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: StringFieldUpdateOperationsInput | string
    lastIp?: StringFieldUpdateOperationsInput | string
    coarseLocation?: NullableStringFieldUpdateOperationsInput | string | null
    isInitialSignupDevice?: BoolFieldUpdateOperationsInput | boolean
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    lastSeenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    trustedUntil?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: IdentifierUpdateOneRequiredWithoutTrustedDevicesNestedInput
  }

  export type TrustedDeviceUncheckedUpdateWithoutSessionsInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    browser?: NullableStringFieldUpdateOperationsInput | string | null
    os?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: StringFieldUpdateOperationsInput | string
    lastIp?: StringFieldUpdateOperationsInput | string
    coarseLocation?: NullableStringFieldUpdateOperationsInput | string | null
    isInitialSignupDevice?: BoolFieldUpdateOperationsInput | boolean
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    lastSeenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    trustedUntil?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefreshTokenUpsertWithWhereUniqueWithoutSessionInput = {
    where: RefreshTokenWhereUniqueInput
    update: XOR<RefreshTokenUpdateWithoutSessionInput, RefreshTokenUncheckedUpdateWithoutSessionInput>
    create: XOR<RefreshTokenCreateWithoutSessionInput, RefreshTokenUncheckedCreateWithoutSessionInput>
  }

  export type RefreshTokenUpdateWithWhereUniqueWithoutSessionInput = {
    where: RefreshTokenWhereUniqueInput
    data: XOR<RefreshTokenUpdateWithoutSessionInput, RefreshTokenUncheckedUpdateWithoutSessionInput>
  }

  export type RefreshTokenUpdateManyWithWhereWithoutSessionInput = {
    where: RefreshTokenScalarWhereInput
    data: XOR<RefreshTokenUpdateManyMutationInput, RefreshTokenUncheckedUpdateManyWithoutSessionInput>
  }

  export type UserSessionCreateWithoutRefreshTokensInput = {
    id?: string
    familyId?: string
    clientIp: string
    deviceFingerprintHash: string
    isActive?: boolean
    revokedAt?: Date | string | null
    revokeReason?: $Enums.SessionRevokeReason | null
    lastActiveAt?: Date | string
    expiresAt: Date | string
    createdAt?: Date | string
    user: IdentifierCreateNestedOneWithoutSessionsInput
    trustedDevice?: TrustedDeviceCreateNestedOneWithoutSessionsInput
  }

  export type UserSessionUncheckedCreateWithoutRefreshTokensInput = {
    id?: string
    userId: string
    trustedDeviceId?: string | null
    familyId?: string
    clientIp: string
    deviceFingerprintHash: string
    isActive?: boolean
    revokedAt?: Date | string | null
    revokeReason?: $Enums.SessionRevokeReason | null
    lastActiveAt?: Date | string
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type UserSessionCreateOrConnectWithoutRefreshTokensInput = {
    where: UserSessionWhereUniqueInput
    create: XOR<UserSessionCreateWithoutRefreshTokensInput, UserSessionUncheckedCreateWithoutRefreshTokensInput>
  }

  export type IdentifierCreateWithoutRefreshTokensInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    image?: string | null
    role?: $Enums.UserRole
    isVerified?: boolean
    emailVerifiedAt?: Date | string | null
    phoneNumber?: string | null
    phoneVerifiedAt?: Date | string | null
    accountStatus?: $Enums.AuthAccountStatus
    passwordChangedAt?: Date | string | null
    suspendedAt?: Date | string | null
    suspensionReason?: string | null
    blockedAt?: Date | string | null
    blockedReason?: string | null
    deletedAt?: Date | string | null
    mfaFailedAttempts?: number
    mfaLastFailedAt?: Date | string | null
    mfaLockedUntil?: Date | string | null
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    signupRiskEvaluations?: SignupRiskEvaluationCreateNestedManyWithoutUserInput
    otpChallenges?: OtpChallengeCreateNestedManyWithoutUserInput
    trustedDevices?: TrustedDeviceCreateNestedManyWithoutUserInput
    sessions?: UserSessionCreateNestedManyWithoutUserInput
    oauthIdentities?: OauthIdentityCreateNestedManyWithoutUserInput
    authAuditLogs?: AuthAuditLogCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
  }

  export type IdentifierUncheckedCreateWithoutRefreshTokensInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    image?: string | null
    role?: $Enums.UserRole
    isVerified?: boolean
    emailVerifiedAt?: Date | string | null
    phoneNumber?: string | null
    phoneVerifiedAt?: Date | string | null
    accountStatus?: $Enums.AuthAccountStatus
    passwordChangedAt?: Date | string | null
    suspendedAt?: Date | string | null
    suspensionReason?: string | null
    blockedAt?: Date | string | null
    blockedReason?: string | null
    deletedAt?: Date | string | null
    mfaFailedAttempts?: number
    mfaLastFailedAt?: Date | string | null
    mfaLockedUntil?: Date | string | null
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUncheckedCreateNestedManyWithoutUserInput
    otpChallenges?: OtpChallengeUncheckedCreateNestedManyWithoutUserInput
    trustedDevices?: TrustedDeviceUncheckedCreateNestedManyWithoutUserInput
    sessions?: UserSessionUncheckedCreateNestedManyWithoutUserInput
    oauthIdentities?: OauthIdentityUncheckedCreateNestedManyWithoutUserInput
    authAuditLogs?: AuthAuditLogUncheckedCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type IdentifierCreateOrConnectWithoutRefreshTokensInput = {
    where: IdentifierWhereUniqueInput
    create: XOR<IdentifierCreateWithoutRefreshTokensInput, IdentifierUncheckedCreateWithoutRefreshTokensInput>
  }

  export type RefreshTokenCreateWithoutChildrenInput = {
    id?: string
    familyId: string
    tokenHash: string
    isRevoked?: boolean
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    expiresAt: Date | string
    createdAt?: Date | string
    session: UserSessionCreateNestedOneWithoutRefreshTokensInput
    user: IdentifierCreateNestedOneWithoutRefreshTokensInput
    parent?: RefreshTokenCreateNestedOneWithoutChildrenInput
  }

  export type RefreshTokenUncheckedCreateWithoutChildrenInput = {
    id?: string
    sessionId: string
    userId: string
    familyId: string
    tokenHash: string
    parentTokenId?: string | null
    isRevoked?: boolean
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type RefreshTokenCreateOrConnectWithoutChildrenInput = {
    where: RefreshTokenWhereUniqueInput
    create: XOR<RefreshTokenCreateWithoutChildrenInput, RefreshTokenUncheckedCreateWithoutChildrenInput>
  }

  export type RefreshTokenCreateWithoutParentInput = {
    id?: string
    familyId: string
    tokenHash: string
    isRevoked?: boolean
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    expiresAt: Date | string
    createdAt?: Date | string
    session: UserSessionCreateNestedOneWithoutRefreshTokensInput
    user: IdentifierCreateNestedOneWithoutRefreshTokensInput
    children?: RefreshTokenCreateNestedManyWithoutParentInput
  }

  export type RefreshTokenUncheckedCreateWithoutParentInput = {
    id?: string
    sessionId: string
    userId: string
    familyId: string
    tokenHash: string
    isRevoked?: boolean
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    expiresAt: Date | string
    createdAt?: Date | string
    children?: RefreshTokenUncheckedCreateNestedManyWithoutParentInput
  }

  export type RefreshTokenCreateOrConnectWithoutParentInput = {
    where: RefreshTokenWhereUniqueInput
    create: XOR<RefreshTokenCreateWithoutParentInput, RefreshTokenUncheckedCreateWithoutParentInput>
  }

  export type RefreshTokenCreateManyParentInputEnvelope = {
    data: RefreshTokenCreateManyParentInput | RefreshTokenCreateManyParentInput[]
    skipDuplicates?: boolean
  }

  export type UserSessionUpsertWithoutRefreshTokensInput = {
    update: XOR<UserSessionUpdateWithoutRefreshTokensInput, UserSessionUncheckedUpdateWithoutRefreshTokensInput>
    create: XOR<UserSessionCreateWithoutRefreshTokensInput, UserSessionUncheckedCreateWithoutRefreshTokensInput>
    where?: UserSessionWhereInput
  }

  export type UserSessionUpdateToOneWithWhereWithoutRefreshTokensInput = {
    where?: UserSessionWhereInput
    data: XOR<UserSessionUpdateWithoutRefreshTokensInput, UserSessionUncheckedUpdateWithoutRefreshTokensInput>
  }

  export type UserSessionUpdateWithoutRefreshTokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokeReason?: NullableEnumSessionRevokeReasonFieldUpdateOperationsInput | $Enums.SessionRevokeReason | null
    lastActiveAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: IdentifierUpdateOneRequiredWithoutSessionsNestedInput
    trustedDevice?: TrustedDeviceUpdateOneWithoutSessionsNestedInput
  }

  export type UserSessionUncheckedUpdateWithoutRefreshTokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    trustedDeviceId?: NullableStringFieldUpdateOperationsInput | string | null
    familyId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokeReason?: NullableEnumSessionRevokeReasonFieldUpdateOperationsInput | $Enums.SessionRevokeReason | null
    lastActiveAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IdentifierUpsertWithoutRefreshTokensInput = {
    update: XOR<IdentifierUpdateWithoutRefreshTokensInput, IdentifierUncheckedUpdateWithoutRefreshTokensInput>
    create: XOR<IdentifierCreateWithoutRefreshTokensInput, IdentifierUncheckedCreateWithoutRefreshTokensInput>
    where?: IdentifierWhereInput
  }

  export type IdentifierUpdateToOneWithWhereWithoutRefreshTokensInput = {
    where?: IdentifierWhereInput
    data: XOR<IdentifierUpdateWithoutRefreshTokensInput, IdentifierUncheckedUpdateWithoutRefreshTokensInput>
  }

  export type IdentifierUpdateWithoutRefreshTokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accountStatus?: EnumAuthAccountStatusFieldUpdateOperationsInput | $Enums.AuthAccountStatus
    passwordChangedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspendedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspensionReason?: NullableStringFieldUpdateOperationsInput | string | null
    blockedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    blockedReason?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaFailedAttempts?: IntFieldUpdateOperationsInput | number
    mfaLastFailedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaLockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUpdateManyWithoutUserNestedInput
    otpChallenges?: OtpChallengeUpdateManyWithoutUserNestedInput
    trustedDevices?: TrustedDeviceUpdateManyWithoutUserNestedInput
    sessions?: UserSessionUpdateManyWithoutUserNestedInput
    oauthIdentities?: OauthIdentityUpdateManyWithoutUserNestedInput
    authAuditLogs?: AuthAuditLogUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
  }

  export type IdentifierUncheckedUpdateWithoutRefreshTokensInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accountStatus?: EnumAuthAccountStatusFieldUpdateOperationsInput | $Enums.AuthAccountStatus
    passwordChangedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspendedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspensionReason?: NullableStringFieldUpdateOperationsInput | string | null
    blockedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    blockedReason?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaFailedAttempts?: IntFieldUpdateOperationsInput | number
    mfaLastFailedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaLockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUncheckedUpdateManyWithoutUserNestedInput
    otpChallenges?: OtpChallengeUncheckedUpdateManyWithoutUserNestedInput
    trustedDevices?: TrustedDeviceUncheckedUpdateManyWithoutUserNestedInput
    sessions?: UserSessionUncheckedUpdateManyWithoutUserNestedInput
    oauthIdentities?: OauthIdentityUncheckedUpdateManyWithoutUserNestedInput
    authAuditLogs?: AuthAuditLogUncheckedUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type RefreshTokenUpsertWithoutChildrenInput = {
    update: XOR<RefreshTokenUpdateWithoutChildrenInput, RefreshTokenUncheckedUpdateWithoutChildrenInput>
    create: XOR<RefreshTokenCreateWithoutChildrenInput, RefreshTokenUncheckedCreateWithoutChildrenInput>
    where?: RefreshTokenWhereInput
  }

  export type RefreshTokenUpdateToOneWithWhereWithoutChildrenInput = {
    where?: RefreshTokenWhereInput
    data: XOR<RefreshTokenUpdateWithoutChildrenInput, RefreshTokenUncheckedUpdateWithoutChildrenInput>
  }

  export type RefreshTokenUpdateWithoutChildrenInput = {
    id?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    session?: UserSessionUpdateOneRequiredWithoutRefreshTokensNestedInput
    user?: IdentifierUpdateOneRequiredWithoutRefreshTokensNestedInput
    parent?: RefreshTokenUpdateOneWithoutChildrenNestedInput
  }

  export type RefreshTokenUncheckedUpdateWithoutChildrenInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    parentTokenId?: NullableStringFieldUpdateOperationsInput | string | null
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefreshTokenUpsertWithWhereUniqueWithoutParentInput = {
    where: RefreshTokenWhereUniqueInput
    update: XOR<RefreshTokenUpdateWithoutParentInput, RefreshTokenUncheckedUpdateWithoutParentInput>
    create: XOR<RefreshTokenCreateWithoutParentInput, RefreshTokenUncheckedCreateWithoutParentInput>
  }

  export type RefreshTokenUpdateWithWhereUniqueWithoutParentInput = {
    where: RefreshTokenWhereUniqueInput
    data: XOR<RefreshTokenUpdateWithoutParentInput, RefreshTokenUncheckedUpdateWithoutParentInput>
  }

  export type RefreshTokenUpdateManyWithWhereWithoutParentInput = {
    where: RefreshTokenScalarWhereInput
    data: XOR<RefreshTokenUpdateManyMutationInput, RefreshTokenUncheckedUpdateManyWithoutParentInput>
  }

  export type SignupRiskEvaluationCreateWithoutOauthPkceStatesInput = {
    id?: string
    emailNormalized?: string | null
    flowIntent: $Enums.AuthFlowIntent
    edgeRequestId: string
    wafBotScore?: number | null
    wafBotSignals?: SignupRiskEvaluationCreatewafBotSignalsInput | string[]
    wafIpReputation?: string | null
    wafSecurityAction: $Enums.WafSecurityAction
    wafChallengeType?: $Enums.WafChallengeType | null
    wafChallengeStatus?: $Enums.WafChallengeStatus
    wafRateLimitTriggered?: boolean
    nginxRequestId: string
    clientIp: string
    peerIp: string
    requestMethod: string
    requestUri: string
    connectionConcurrency?: number | null
    connectionLimitStatus: $Enums.NginxLimitStatus
    localRateLimitOutcome: $Enums.NginxLimitStatus
    gatewayRequestId: string
    gatewayRateLimitStatus: $Enums.GatewayDecisionStatus
    gatewayPolicyStatus: $Enums.GatewayPolicyStatus
    upstreamService?: string
    deviceFingerprintHash: string
    userAgent: string
    coarseLocation?: string | null
    isDisposableEmail?: boolean
    isRateOrSubnetSurge?: boolean
    totalRiskScore: number
    decision: $Enums.RiskDecision
    riskOtpPassed?: boolean | null
    createdAt?: Date | string
    user?: IdentifierCreateNestedOneWithoutSignupRiskEvaluationsInput
    riskOtpChallenge?: OtpChallengeCreateNestedOneWithoutRiskEvaluationsInput
  }

  export type SignupRiskEvaluationUncheckedCreateWithoutOauthPkceStatesInput = {
    id?: string
    userId?: string | null
    emailNormalized?: string | null
    flowIntent: $Enums.AuthFlowIntent
    edgeRequestId: string
    wafBotScore?: number | null
    wafBotSignals?: SignupRiskEvaluationCreatewafBotSignalsInput | string[]
    wafIpReputation?: string | null
    wafSecurityAction: $Enums.WafSecurityAction
    wafChallengeType?: $Enums.WafChallengeType | null
    wafChallengeStatus?: $Enums.WafChallengeStatus
    wafRateLimitTriggered?: boolean
    nginxRequestId: string
    clientIp: string
    peerIp: string
    requestMethod: string
    requestUri: string
    connectionConcurrency?: number | null
    connectionLimitStatus: $Enums.NginxLimitStatus
    localRateLimitOutcome: $Enums.NginxLimitStatus
    gatewayRequestId: string
    gatewayRateLimitStatus: $Enums.GatewayDecisionStatus
    gatewayPolicyStatus: $Enums.GatewayPolicyStatus
    upstreamService?: string
    deviceFingerprintHash: string
    userAgent: string
    coarseLocation?: string | null
    isDisposableEmail?: boolean
    isRateOrSubnetSurge?: boolean
    totalRiskScore: number
    decision: $Enums.RiskDecision
    riskOtpChallengeId?: string | null
    riskOtpPassed?: boolean | null
    createdAt?: Date | string
  }

  export type SignupRiskEvaluationCreateOrConnectWithoutOauthPkceStatesInput = {
    where: SignupRiskEvaluationWhereUniqueInput
    create: XOR<SignupRiskEvaluationCreateWithoutOauthPkceStatesInput, SignupRiskEvaluationUncheckedCreateWithoutOauthPkceStatesInput>
  }

  export type SignupRiskEvaluationUpsertWithoutOauthPkceStatesInput = {
    update: XOR<SignupRiskEvaluationUpdateWithoutOauthPkceStatesInput, SignupRiskEvaluationUncheckedUpdateWithoutOauthPkceStatesInput>
    create: XOR<SignupRiskEvaluationCreateWithoutOauthPkceStatesInput, SignupRiskEvaluationUncheckedCreateWithoutOauthPkceStatesInput>
    where?: SignupRiskEvaluationWhereInput
  }

  export type SignupRiskEvaluationUpdateToOneWithWhereWithoutOauthPkceStatesInput = {
    where?: SignupRiskEvaluationWhereInput
    data: XOR<SignupRiskEvaluationUpdateWithoutOauthPkceStatesInput, SignupRiskEvaluationUncheckedUpdateWithoutOauthPkceStatesInput>
  }

  export type SignupRiskEvaluationUpdateWithoutOauthPkceStatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    emailNormalized?: NullableStringFieldUpdateOperationsInput | string | null
    flowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    edgeRequestId?: StringFieldUpdateOperationsInput | string
    wafBotScore?: NullableIntFieldUpdateOperationsInput | number | null
    wafBotSignals?: SignupRiskEvaluationUpdatewafBotSignalsInput | string[]
    wafIpReputation?: NullableStringFieldUpdateOperationsInput | string | null
    wafSecurityAction?: EnumWafSecurityActionFieldUpdateOperationsInput | $Enums.WafSecurityAction
    wafChallengeType?: NullableEnumWafChallengeTypeFieldUpdateOperationsInput | $Enums.WafChallengeType | null
    wafChallengeStatus?: EnumWafChallengeStatusFieldUpdateOperationsInput | $Enums.WafChallengeStatus
    wafRateLimitTriggered?: BoolFieldUpdateOperationsInput | boolean
    nginxRequestId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    peerIp?: StringFieldUpdateOperationsInput | string
    requestMethod?: StringFieldUpdateOperationsInput | string
    requestUri?: StringFieldUpdateOperationsInput | string
    connectionConcurrency?: NullableIntFieldUpdateOperationsInput | number | null
    connectionLimitStatus?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    localRateLimitOutcome?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    gatewayRequestId?: StringFieldUpdateOperationsInput | string
    gatewayRateLimitStatus?: EnumGatewayDecisionStatusFieldUpdateOperationsInput | $Enums.GatewayDecisionStatus
    gatewayPolicyStatus?: EnumGatewayPolicyStatusFieldUpdateOperationsInput | $Enums.GatewayPolicyStatus
    upstreamService?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    userAgent?: StringFieldUpdateOperationsInput | string
    coarseLocation?: NullableStringFieldUpdateOperationsInput | string | null
    isDisposableEmail?: BoolFieldUpdateOperationsInput | boolean
    isRateOrSubnetSurge?: BoolFieldUpdateOperationsInput | boolean
    totalRiskScore?: IntFieldUpdateOperationsInput | number
    decision?: EnumRiskDecisionFieldUpdateOperationsInput | $Enums.RiskDecision
    riskOtpPassed?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: IdentifierUpdateOneWithoutSignupRiskEvaluationsNestedInput
    riskOtpChallenge?: OtpChallengeUpdateOneWithoutRiskEvaluationsNestedInput
  }

  export type SignupRiskEvaluationUncheckedUpdateWithoutOauthPkceStatesInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    emailNormalized?: NullableStringFieldUpdateOperationsInput | string | null
    flowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    edgeRequestId?: StringFieldUpdateOperationsInput | string
    wafBotScore?: NullableIntFieldUpdateOperationsInput | number | null
    wafBotSignals?: SignupRiskEvaluationUpdatewafBotSignalsInput | string[]
    wafIpReputation?: NullableStringFieldUpdateOperationsInput | string | null
    wafSecurityAction?: EnumWafSecurityActionFieldUpdateOperationsInput | $Enums.WafSecurityAction
    wafChallengeType?: NullableEnumWafChallengeTypeFieldUpdateOperationsInput | $Enums.WafChallengeType | null
    wafChallengeStatus?: EnumWafChallengeStatusFieldUpdateOperationsInput | $Enums.WafChallengeStatus
    wafRateLimitTriggered?: BoolFieldUpdateOperationsInput | boolean
    nginxRequestId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    peerIp?: StringFieldUpdateOperationsInput | string
    requestMethod?: StringFieldUpdateOperationsInput | string
    requestUri?: StringFieldUpdateOperationsInput | string
    connectionConcurrency?: NullableIntFieldUpdateOperationsInput | number | null
    connectionLimitStatus?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    localRateLimitOutcome?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    gatewayRequestId?: StringFieldUpdateOperationsInput | string
    gatewayRateLimitStatus?: EnumGatewayDecisionStatusFieldUpdateOperationsInput | $Enums.GatewayDecisionStatus
    gatewayPolicyStatus?: EnumGatewayPolicyStatusFieldUpdateOperationsInput | $Enums.GatewayPolicyStatus
    upstreamService?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    userAgent?: StringFieldUpdateOperationsInput | string
    coarseLocation?: NullableStringFieldUpdateOperationsInput | string | null
    isDisposableEmail?: BoolFieldUpdateOperationsInput | boolean
    isRateOrSubnetSurge?: BoolFieldUpdateOperationsInput | boolean
    totalRiskScore?: IntFieldUpdateOperationsInput | number
    decision?: EnumRiskDecisionFieldUpdateOperationsInput | $Enums.RiskDecision
    riskOtpChallengeId?: NullableStringFieldUpdateOperationsInput | string | null
    riskOtpPassed?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IdentifierCreateWithoutOauthIdentitiesInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    image?: string | null
    role?: $Enums.UserRole
    isVerified?: boolean
    emailVerifiedAt?: Date | string | null
    phoneNumber?: string | null
    phoneVerifiedAt?: Date | string | null
    accountStatus?: $Enums.AuthAccountStatus
    passwordChangedAt?: Date | string | null
    suspendedAt?: Date | string | null
    suspensionReason?: string | null
    blockedAt?: Date | string | null
    blockedReason?: string | null
    deletedAt?: Date | string | null
    mfaFailedAttempts?: number
    mfaLastFailedAt?: Date | string | null
    mfaLockedUntil?: Date | string | null
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    signupRiskEvaluations?: SignupRiskEvaluationCreateNestedManyWithoutUserInput
    otpChallenges?: OtpChallengeCreateNestedManyWithoutUserInput
    trustedDevices?: TrustedDeviceCreateNestedManyWithoutUserInput
    sessions?: UserSessionCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenCreateNestedManyWithoutUserInput
    authAuditLogs?: AuthAuditLogCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
  }

  export type IdentifierUncheckedCreateWithoutOauthIdentitiesInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    image?: string | null
    role?: $Enums.UserRole
    isVerified?: boolean
    emailVerifiedAt?: Date | string | null
    phoneNumber?: string | null
    phoneVerifiedAt?: Date | string | null
    accountStatus?: $Enums.AuthAccountStatus
    passwordChangedAt?: Date | string | null
    suspendedAt?: Date | string | null
    suspensionReason?: string | null
    blockedAt?: Date | string | null
    blockedReason?: string | null
    deletedAt?: Date | string | null
    mfaFailedAttempts?: number
    mfaLastFailedAt?: Date | string | null
    mfaLockedUntil?: Date | string | null
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUncheckedCreateNestedManyWithoutUserInput
    otpChallenges?: OtpChallengeUncheckedCreateNestedManyWithoutUserInput
    trustedDevices?: TrustedDeviceUncheckedCreateNestedManyWithoutUserInput
    sessions?: UserSessionUncheckedCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    authAuditLogs?: AuthAuditLogUncheckedCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type IdentifierCreateOrConnectWithoutOauthIdentitiesInput = {
    where: IdentifierWhereUniqueInput
    create: XOR<IdentifierCreateWithoutOauthIdentitiesInput, IdentifierUncheckedCreateWithoutOauthIdentitiesInput>
  }

  export type IdentifierUpsertWithoutOauthIdentitiesInput = {
    update: XOR<IdentifierUpdateWithoutOauthIdentitiesInput, IdentifierUncheckedUpdateWithoutOauthIdentitiesInput>
    create: XOR<IdentifierCreateWithoutOauthIdentitiesInput, IdentifierUncheckedCreateWithoutOauthIdentitiesInput>
    where?: IdentifierWhereInput
  }

  export type IdentifierUpdateToOneWithWhereWithoutOauthIdentitiesInput = {
    where?: IdentifierWhereInput
    data: XOR<IdentifierUpdateWithoutOauthIdentitiesInput, IdentifierUncheckedUpdateWithoutOauthIdentitiesInput>
  }

  export type IdentifierUpdateWithoutOauthIdentitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accountStatus?: EnumAuthAccountStatusFieldUpdateOperationsInput | $Enums.AuthAccountStatus
    passwordChangedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspendedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspensionReason?: NullableStringFieldUpdateOperationsInput | string | null
    blockedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    blockedReason?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaFailedAttempts?: IntFieldUpdateOperationsInput | number
    mfaLastFailedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaLockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUpdateManyWithoutUserNestedInput
    otpChallenges?: OtpChallengeUpdateManyWithoutUserNestedInput
    trustedDevices?: TrustedDeviceUpdateManyWithoutUserNestedInput
    sessions?: UserSessionUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUpdateManyWithoutUserNestedInput
    authAuditLogs?: AuthAuditLogUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
  }

  export type IdentifierUncheckedUpdateWithoutOauthIdentitiesInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accountStatus?: EnumAuthAccountStatusFieldUpdateOperationsInput | $Enums.AuthAccountStatus
    passwordChangedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspendedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspensionReason?: NullableStringFieldUpdateOperationsInput | string | null
    blockedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    blockedReason?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaFailedAttempts?: IntFieldUpdateOperationsInput | number
    mfaLastFailedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaLockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUncheckedUpdateManyWithoutUserNestedInput
    otpChallenges?: OtpChallengeUncheckedUpdateManyWithoutUserNestedInput
    trustedDevices?: TrustedDeviceUncheckedUpdateManyWithoutUserNestedInput
    sessions?: UserSessionUncheckedUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    authAuditLogs?: AuthAuditLogUncheckedUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type IdentifierCreateWithoutAuthAuditLogsInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    image?: string | null
    role?: $Enums.UserRole
    isVerified?: boolean
    emailVerifiedAt?: Date | string | null
    phoneNumber?: string | null
    phoneVerifiedAt?: Date | string | null
    accountStatus?: $Enums.AuthAccountStatus
    passwordChangedAt?: Date | string | null
    suspendedAt?: Date | string | null
    suspensionReason?: string | null
    blockedAt?: Date | string | null
    blockedReason?: string | null
    deletedAt?: Date | string | null
    mfaFailedAttempts?: number
    mfaLastFailedAt?: Date | string | null
    mfaLockedUntil?: Date | string | null
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    signupRiskEvaluations?: SignupRiskEvaluationCreateNestedManyWithoutUserInput
    otpChallenges?: OtpChallengeCreateNestedManyWithoutUserInput
    trustedDevices?: TrustedDeviceCreateNestedManyWithoutUserInput
    sessions?: UserSessionCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenCreateNestedManyWithoutUserInput
    oauthIdentities?: OauthIdentityCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenCreateNestedManyWithoutUserInput
  }

  export type IdentifierUncheckedCreateWithoutAuthAuditLogsInput = {
    id?: string
    name: string
    email: string
    password?: string | null
    image?: string | null
    role?: $Enums.UserRole
    isVerified?: boolean
    emailVerifiedAt?: Date | string | null
    phoneNumber?: string | null
    phoneVerifiedAt?: Date | string | null
    accountStatus?: $Enums.AuthAccountStatus
    passwordChangedAt?: Date | string | null
    suspendedAt?: Date | string | null
    suspensionReason?: string | null
    blockedAt?: Date | string | null
    blockedReason?: string | null
    deletedAt?: Date | string | null
    mfaFailedAttempts?: number
    mfaLastFailedAt?: Date | string | null
    mfaLockedUntil?: Date | string | null
    lastLoginAt?: Date | string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUncheckedCreateNestedManyWithoutUserInput
    otpChallenges?: OtpChallengeUncheckedCreateNestedManyWithoutUserInput
    trustedDevices?: TrustedDeviceUncheckedCreateNestedManyWithoutUserInput
    sessions?: UserSessionUncheckedCreateNestedManyWithoutUserInput
    refreshTokens?: RefreshTokenUncheckedCreateNestedManyWithoutUserInput
    oauthIdentities?: OauthIdentityUncheckedCreateNestedManyWithoutUserInput
    passwordResetTokens?: PasswordResetTokenUncheckedCreateNestedManyWithoutUserInput
  }

  export type IdentifierCreateOrConnectWithoutAuthAuditLogsInput = {
    where: IdentifierWhereUniqueInput
    create: XOR<IdentifierCreateWithoutAuthAuditLogsInput, IdentifierUncheckedCreateWithoutAuthAuditLogsInput>
  }

  export type IdentifierUpsertWithoutAuthAuditLogsInput = {
    update: XOR<IdentifierUpdateWithoutAuthAuditLogsInput, IdentifierUncheckedUpdateWithoutAuthAuditLogsInput>
    create: XOR<IdentifierCreateWithoutAuthAuditLogsInput, IdentifierUncheckedCreateWithoutAuthAuditLogsInput>
    where?: IdentifierWhereInput
  }

  export type IdentifierUpdateToOneWithWhereWithoutAuthAuditLogsInput = {
    where?: IdentifierWhereInput
    data: XOR<IdentifierUpdateWithoutAuthAuditLogsInput, IdentifierUncheckedUpdateWithoutAuthAuditLogsInput>
  }

  export type IdentifierUpdateWithoutAuthAuditLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accountStatus?: EnumAuthAccountStatusFieldUpdateOperationsInput | $Enums.AuthAccountStatus
    passwordChangedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspendedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspensionReason?: NullableStringFieldUpdateOperationsInput | string | null
    blockedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    blockedReason?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaFailedAttempts?: IntFieldUpdateOperationsInput | number
    mfaLastFailedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaLockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUpdateManyWithoutUserNestedInput
    otpChallenges?: OtpChallengeUpdateManyWithoutUserNestedInput
    trustedDevices?: TrustedDeviceUpdateManyWithoutUserNestedInput
    sessions?: UserSessionUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUpdateManyWithoutUserNestedInput
    oauthIdentities?: OauthIdentityUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUpdateManyWithoutUserNestedInput
  }

  export type IdentifierUncheckedUpdateWithoutAuthAuditLogsInput = {
    id?: StringFieldUpdateOperationsInput | string
    name?: StringFieldUpdateOperationsInput | string
    email?: StringFieldUpdateOperationsInput | string
    password?: NullableStringFieldUpdateOperationsInput | string | null
    image?: NullableStringFieldUpdateOperationsInput | string | null
    role?: EnumUserRoleFieldUpdateOperationsInput | $Enums.UserRole
    isVerified?: BoolFieldUpdateOperationsInput | boolean
    emailVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phoneNumber?: NullableStringFieldUpdateOperationsInput | string | null
    phoneVerifiedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    accountStatus?: EnumAuthAccountStatusFieldUpdateOperationsInput | $Enums.AuthAccountStatus
    passwordChangedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspendedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    suspensionReason?: NullableStringFieldUpdateOperationsInput | string | null
    blockedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    blockedReason?: NullableStringFieldUpdateOperationsInput | string | null
    deletedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaFailedAttempts?: IntFieldUpdateOperationsInput | number
    mfaLastFailedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    mfaLockedUntil?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    lastLoginAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    signupRiskEvaluations?: SignupRiskEvaluationUncheckedUpdateManyWithoutUserNestedInput
    otpChallenges?: OtpChallengeUncheckedUpdateManyWithoutUserNestedInput
    trustedDevices?: TrustedDeviceUncheckedUpdateManyWithoutUserNestedInput
    sessions?: UserSessionUncheckedUpdateManyWithoutUserNestedInput
    refreshTokens?: RefreshTokenUncheckedUpdateManyWithoutUserNestedInput
    oauthIdentities?: OauthIdentityUncheckedUpdateManyWithoutUserNestedInput
    passwordResetTokens?: PasswordResetTokenUncheckedUpdateManyWithoutUserNestedInput
  }

  export type SignupRiskEvaluationCreateManyUserInput = {
    id?: string
    emailNormalized?: string | null
    flowIntent: $Enums.AuthFlowIntent
    edgeRequestId: string
    wafBotScore?: number | null
    wafBotSignals?: SignupRiskEvaluationCreatewafBotSignalsInput | string[]
    wafIpReputation?: string | null
    wafSecurityAction: $Enums.WafSecurityAction
    wafChallengeType?: $Enums.WafChallengeType | null
    wafChallengeStatus?: $Enums.WafChallengeStatus
    wafRateLimitTriggered?: boolean
    nginxRequestId: string
    clientIp: string
    peerIp: string
    requestMethod: string
    requestUri: string
    connectionConcurrency?: number | null
    connectionLimitStatus: $Enums.NginxLimitStatus
    localRateLimitOutcome: $Enums.NginxLimitStatus
    gatewayRequestId: string
    gatewayRateLimitStatus: $Enums.GatewayDecisionStatus
    gatewayPolicyStatus: $Enums.GatewayPolicyStatus
    upstreamService?: string
    deviceFingerprintHash: string
    userAgent: string
    coarseLocation?: string | null
    isDisposableEmail?: boolean
    isRateOrSubnetSurge?: boolean
    totalRiskScore: number
    decision: $Enums.RiskDecision
    riskOtpChallengeId?: string | null
    riskOtpPassed?: boolean | null
    createdAt?: Date | string
  }

  export type OtpChallengeCreateManyUserInput = {
    id?: string
    emailNormalized: string
    purpose: $Enums.OtpPurpose
    originatingFlow: $Enums.OtpOriginatingFlow
    originatingFlowIntent: $Enums.AuthFlowIntent
    otpHash: string
    attempts?: number
    maxAttempts?: number
    isLocked?: boolean
    pendingOauthProvider?: $Enums.OauthProvider | null
    pendingOauthSub?: string | null
    pendingOauthName?: string | null
    requestIp: string
    deviceFingerprintHash: string
    expiresAt: Date | string
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type TrustedDeviceCreateManyUserInput = {
    id?: string
    deviceFingerprintHash: string
    browser?: string | null
    os?: string | null
    userAgent: string
    lastIp: string
    coarseLocation?: string | null
    isInitialSignupDevice?: boolean
    isRevoked?: boolean
    lastSeenAt?: Date | string
    trustedUntil: Date | string
    createdAt?: Date | string
  }

  export type UserSessionCreateManyUserInput = {
    id?: string
    trustedDeviceId?: string | null
    familyId?: string
    clientIp: string
    deviceFingerprintHash: string
    isActive?: boolean
    revokedAt?: Date | string | null
    revokeReason?: $Enums.SessionRevokeReason | null
    lastActiveAt?: Date | string
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type RefreshTokenCreateManyUserInput = {
    id?: string
    sessionId: string
    familyId: string
    tokenHash: string
    parentTokenId?: string | null
    isRevoked?: boolean
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type OauthIdentityCreateManyUserInput = {
    id?: string
    provider?: $Enums.OauthProvider
    providerUserId: string
    googleSub?: string | null
    providerEmail: string
    providerEmailVerified?: boolean
    providerName?: string | null
    linkedVia: $Enums.OauthLinkMethod
    lastUsedAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type AuthAuditLogCreateManyUserInput = {
    id?: string
    emailAttempted?: string | null
    eventType: $Enums.SecurityEventType
    flowIntent?: $Enums.AuthFlowIntent | null
    nginxRequestId?: string | null
    clientIp: string
    deviceFingerprintHash?: string | null
    userAgent?: string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type PasswordResetTokenCreateManyUserInput = {
    id?: string
    otpChallengeId: string
    tokenHash: string
    expiresAt: Date | string
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type SignupRiskEvaluationUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    emailNormalized?: NullableStringFieldUpdateOperationsInput | string | null
    flowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    edgeRequestId?: StringFieldUpdateOperationsInput | string
    wafBotScore?: NullableIntFieldUpdateOperationsInput | number | null
    wafBotSignals?: SignupRiskEvaluationUpdatewafBotSignalsInput | string[]
    wafIpReputation?: NullableStringFieldUpdateOperationsInput | string | null
    wafSecurityAction?: EnumWafSecurityActionFieldUpdateOperationsInput | $Enums.WafSecurityAction
    wafChallengeType?: NullableEnumWafChallengeTypeFieldUpdateOperationsInput | $Enums.WafChallengeType | null
    wafChallengeStatus?: EnumWafChallengeStatusFieldUpdateOperationsInput | $Enums.WafChallengeStatus
    wafRateLimitTriggered?: BoolFieldUpdateOperationsInput | boolean
    nginxRequestId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    peerIp?: StringFieldUpdateOperationsInput | string
    requestMethod?: StringFieldUpdateOperationsInput | string
    requestUri?: StringFieldUpdateOperationsInput | string
    connectionConcurrency?: NullableIntFieldUpdateOperationsInput | number | null
    connectionLimitStatus?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    localRateLimitOutcome?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    gatewayRequestId?: StringFieldUpdateOperationsInput | string
    gatewayRateLimitStatus?: EnumGatewayDecisionStatusFieldUpdateOperationsInput | $Enums.GatewayDecisionStatus
    gatewayPolicyStatus?: EnumGatewayPolicyStatusFieldUpdateOperationsInput | $Enums.GatewayPolicyStatus
    upstreamService?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    userAgent?: StringFieldUpdateOperationsInput | string
    coarseLocation?: NullableStringFieldUpdateOperationsInput | string | null
    isDisposableEmail?: BoolFieldUpdateOperationsInput | boolean
    isRateOrSubnetSurge?: BoolFieldUpdateOperationsInput | boolean
    totalRiskScore?: IntFieldUpdateOperationsInput | number
    decision?: EnumRiskDecisionFieldUpdateOperationsInput | $Enums.RiskDecision
    riskOtpPassed?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    riskOtpChallenge?: OtpChallengeUpdateOneWithoutRiskEvaluationsNestedInput
    oauthPkceStates?: OauthPkceStateUpdateManyWithoutRiskEvaluationNestedInput
  }

  export type SignupRiskEvaluationUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    emailNormalized?: NullableStringFieldUpdateOperationsInput | string | null
    flowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    edgeRequestId?: StringFieldUpdateOperationsInput | string
    wafBotScore?: NullableIntFieldUpdateOperationsInput | number | null
    wafBotSignals?: SignupRiskEvaluationUpdatewafBotSignalsInput | string[]
    wafIpReputation?: NullableStringFieldUpdateOperationsInput | string | null
    wafSecurityAction?: EnumWafSecurityActionFieldUpdateOperationsInput | $Enums.WafSecurityAction
    wafChallengeType?: NullableEnumWafChallengeTypeFieldUpdateOperationsInput | $Enums.WafChallengeType | null
    wafChallengeStatus?: EnumWafChallengeStatusFieldUpdateOperationsInput | $Enums.WafChallengeStatus
    wafRateLimitTriggered?: BoolFieldUpdateOperationsInput | boolean
    nginxRequestId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    peerIp?: StringFieldUpdateOperationsInput | string
    requestMethod?: StringFieldUpdateOperationsInput | string
    requestUri?: StringFieldUpdateOperationsInput | string
    connectionConcurrency?: NullableIntFieldUpdateOperationsInput | number | null
    connectionLimitStatus?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    localRateLimitOutcome?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    gatewayRequestId?: StringFieldUpdateOperationsInput | string
    gatewayRateLimitStatus?: EnumGatewayDecisionStatusFieldUpdateOperationsInput | $Enums.GatewayDecisionStatus
    gatewayPolicyStatus?: EnumGatewayPolicyStatusFieldUpdateOperationsInput | $Enums.GatewayPolicyStatus
    upstreamService?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    userAgent?: StringFieldUpdateOperationsInput | string
    coarseLocation?: NullableStringFieldUpdateOperationsInput | string | null
    isDisposableEmail?: BoolFieldUpdateOperationsInput | boolean
    isRateOrSubnetSurge?: BoolFieldUpdateOperationsInput | boolean
    totalRiskScore?: IntFieldUpdateOperationsInput | number
    decision?: EnumRiskDecisionFieldUpdateOperationsInput | $Enums.RiskDecision
    riskOtpChallengeId?: NullableStringFieldUpdateOperationsInput | string | null
    riskOtpPassed?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    oauthPkceStates?: OauthPkceStateUncheckedUpdateManyWithoutRiskEvaluationNestedInput
  }

  export type SignupRiskEvaluationUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    emailNormalized?: NullableStringFieldUpdateOperationsInput | string | null
    flowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    edgeRequestId?: StringFieldUpdateOperationsInput | string
    wafBotScore?: NullableIntFieldUpdateOperationsInput | number | null
    wafBotSignals?: SignupRiskEvaluationUpdatewafBotSignalsInput | string[]
    wafIpReputation?: NullableStringFieldUpdateOperationsInput | string | null
    wafSecurityAction?: EnumWafSecurityActionFieldUpdateOperationsInput | $Enums.WafSecurityAction
    wafChallengeType?: NullableEnumWafChallengeTypeFieldUpdateOperationsInput | $Enums.WafChallengeType | null
    wafChallengeStatus?: EnumWafChallengeStatusFieldUpdateOperationsInput | $Enums.WafChallengeStatus
    wafRateLimitTriggered?: BoolFieldUpdateOperationsInput | boolean
    nginxRequestId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    peerIp?: StringFieldUpdateOperationsInput | string
    requestMethod?: StringFieldUpdateOperationsInput | string
    requestUri?: StringFieldUpdateOperationsInput | string
    connectionConcurrency?: NullableIntFieldUpdateOperationsInput | number | null
    connectionLimitStatus?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    localRateLimitOutcome?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    gatewayRequestId?: StringFieldUpdateOperationsInput | string
    gatewayRateLimitStatus?: EnumGatewayDecisionStatusFieldUpdateOperationsInput | $Enums.GatewayDecisionStatus
    gatewayPolicyStatus?: EnumGatewayPolicyStatusFieldUpdateOperationsInput | $Enums.GatewayPolicyStatus
    upstreamService?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    userAgent?: StringFieldUpdateOperationsInput | string
    coarseLocation?: NullableStringFieldUpdateOperationsInput | string | null
    isDisposableEmail?: BoolFieldUpdateOperationsInput | boolean
    isRateOrSubnetSurge?: BoolFieldUpdateOperationsInput | boolean
    totalRiskScore?: IntFieldUpdateOperationsInput | number
    decision?: EnumRiskDecisionFieldUpdateOperationsInput | $Enums.RiskDecision
    riskOtpChallengeId?: NullableStringFieldUpdateOperationsInput | string | null
    riskOtpPassed?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OtpChallengeUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    emailNormalized?: StringFieldUpdateOperationsInput | string
    purpose?: EnumOtpPurposeFieldUpdateOperationsInput | $Enums.OtpPurpose
    originatingFlow?: EnumOtpOriginatingFlowFieldUpdateOperationsInput | $Enums.OtpOriginatingFlow
    originatingFlowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    otpHash?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    maxAttempts?: IntFieldUpdateOperationsInput | number
    isLocked?: BoolFieldUpdateOperationsInput | boolean
    pendingOauthProvider?: NullableEnumOauthProviderFieldUpdateOperationsInput | $Enums.OauthProvider | null
    pendingOauthSub?: NullableStringFieldUpdateOperationsInput | string | null
    pendingOauthName?: NullableStringFieldUpdateOperationsInput | string | null
    requestIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    riskEvaluations?: SignupRiskEvaluationUpdateManyWithoutRiskOtpChallengeNestedInput
    passwordResetToken?: PasswordResetTokenUpdateOneWithoutOtpChallengeNestedInput
  }

  export type OtpChallengeUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    emailNormalized?: StringFieldUpdateOperationsInput | string
    purpose?: EnumOtpPurposeFieldUpdateOperationsInput | $Enums.OtpPurpose
    originatingFlow?: EnumOtpOriginatingFlowFieldUpdateOperationsInput | $Enums.OtpOriginatingFlow
    originatingFlowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    otpHash?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    maxAttempts?: IntFieldUpdateOperationsInput | number
    isLocked?: BoolFieldUpdateOperationsInput | boolean
    pendingOauthProvider?: NullableEnumOauthProviderFieldUpdateOperationsInput | $Enums.OauthProvider | null
    pendingOauthSub?: NullableStringFieldUpdateOperationsInput | string | null
    pendingOauthName?: NullableStringFieldUpdateOperationsInput | string | null
    requestIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    riskEvaluations?: SignupRiskEvaluationUncheckedUpdateManyWithoutRiskOtpChallengeNestedInput
    passwordResetToken?: PasswordResetTokenUncheckedUpdateOneWithoutOtpChallengeNestedInput
  }

  export type OtpChallengeUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    emailNormalized?: StringFieldUpdateOperationsInput | string
    purpose?: EnumOtpPurposeFieldUpdateOperationsInput | $Enums.OtpPurpose
    originatingFlow?: EnumOtpOriginatingFlowFieldUpdateOperationsInput | $Enums.OtpOriginatingFlow
    originatingFlowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    otpHash?: StringFieldUpdateOperationsInput | string
    attempts?: IntFieldUpdateOperationsInput | number
    maxAttempts?: IntFieldUpdateOperationsInput | number
    isLocked?: BoolFieldUpdateOperationsInput | boolean
    pendingOauthProvider?: NullableEnumOauthProviderFieldUpdateOperationsInput | $Enums.OauthProvider | null
    pendingOauthSub?: NullableStringFieldUpdateOperationsInput | string | null
    pendingOauthName?: NullableStringFieldUpdateOperationsInput | string | null
    requestIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TrustedDeviceUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    browser?: NullableStringFieldUpdateOperationsInput | string | null
    os?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: StringFieldUpdateOperationsInput | string
    lastIp?: StringFieldUpdateOperationsInput | string
    coarseLocation?: NullableStringFieldUpdateOperationsInput | string | null
    isInitialSignupDevice?: BoolFieldUpdateOperationsInput | boolean
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    lastSeenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    trustedUntil?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: UserSessionUpdateManyWithoutTrustedDeviceNestedInput
  }

  export type TrustedDeviceUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    browser?: NullableStringFieldUpdateOperationsInput | string | null
    os?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: StringFieldUpdateOperationsInput | string
    lastIp?: StringFieldUpdateOperationsInput | string
    coarseLocation?: NullableStringFieldUpdateOperationsInput | string | null
    isInitialSignupDevice?: BoolFieldUpdateOperationsInput | boolean
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    lastSeenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    trustedUntil?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: UserSessionUncheckedUpdateManyWithoutTrustedDeviceNestedInput
  }

  export type TrustedDeviceUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    browser?: NullableStringFieldUpdateOperationsInput | string | null
    os?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: StringFieldUpdateOperationsInput | string
    lastIp?: StringFieldUpdateOperationsInput | string
    coarseLocation?: NullableStringFieldUpdateOperationsInput | string | null
    isInitialSignupDevice?: BoolFieldUpdateOperationsInput | boolean
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    lastSeenAt?: DateTimeFieldUpdateOperationsInput | Date | string
    trustedUntil?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserSessionUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokeReason?: NullableEnumSessionRevokeReasonFieldUpdateOperationsInput | $Enums.SessionRevokeReason | null
    lastActiveAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    trustedDevice?: TrustedDeviceUpdateOneWithoutSessionsNestedInput
    refreshTokens?: RefreshTokenUpdateManyWithoutSessionNestedInput
  }

  export type UserSessionUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    trustedDeviceId?: NullableStringFieldUpdateOperationsInput | string | null
    familyId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokeReason?: NullableEnumSessionRevokeReasonFieldUpdateOperationsInput | $Enums.SessionRevokeReason | null
    lastActiveAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    refreshTokens?: RefreshTokenUncheckedUpdateManyWithoutSessionNestedInput
  }

  export type UserSessionUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    trustedDeviceId?: NullableStringFieldUpdateOperationsInput | string | null
    familyId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokeReason?: NullableEnumSessionRevokeReasonFieldUpdateOperationsInput | $Enums.SessionRevokeReason | null
    lastActiveAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefreshTokenUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    session?: UserSessionUpdateOneRequiredWithoutRefreshTokensNestedInput
    parent?: RefreshTokenUpdateOneWithoutChildrenNestedInput
    children?: RefreshTokenUpdateManyWithoutParentNestedInput
  }

  export type RefreshTokenUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionId?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    parentTokenId?: NullableStringFieldUpdateOperationsInput | string | null
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: RefreshTokenUncheckedUpdateManyWithoutParentNestedInput
  }

  export type RefreshTokenUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionId?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    parentTokenId?: NullableStringFieldUpdateOperationsInput | string | null
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OauthIdentityUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    provider?: EnumOauthProviderFieldUpdateOperationsInput | $Enums.OauthProvider
    providerUserId?: StringFieldUpdateOperationsInput | string
    googleSub?: NullableStringFieldUpdateOperationsInput | string | null
    providerEmail?: StringFieldUpdateOperationsInput | string
    providerEmailVerified?: BoolFieldUpdateOperationsInput | boolean
    providerName?: NullableStringFieldUpdateOperationsInput | string | null
    linkedVia?: EnumOauthLinkMethodFieldUpdateOperationsInput | $Enums.OauthLinkMethod
    lastUsedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OauthIdentityUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    provider?: EnumOauthProviderFieldUpdateOperationsInput | $Enums.OauthProvider
    providerUserId?: StringFieldUpdateOperationsInput | string
    googleSub?: NullableStringFieldUpdateOperationsInput | string | null
    providerEmail?: StringFieldUpdateOperationsInput | string
    providerEmailVerified?: BoolFieldUpdateOperationsInput | boolean
    providerName?: NullableStringFieldUpdateOperationsInput | string | null
    linkedVia?: EnumOauthLinkMethodFieldUpdateOperationsInput | $Enums.OauthLinkMethod
    lastUsedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OauthIdentityUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    provider?: EnumOauthProviderFieldUpdateOperationsInput | $Enums.OauthProvider
    providerUserId?: StringFieldUpdateOperationsInput | string
    googleSub?: NullableStringFieldUpdateOperationsInput | string | null
    providerEmail?: StringFieldUpdateOperationsInput | string
    providerEmailVerified?: BoolFieldUpdateOperationsInput | boolean
    providerName?: NullableStringFieldUpdateOperationsInput | string | null
    linkedVia?: EnumOauthLinkMethodFieldUpdateOperationsInput | $Enums.OauthLinkMethod
    lastUsedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuthAuditLogUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    emailAttempted?: NullableStringFieldUpdateOperationsInput | string | null
    eventType?: EnumSecurityEventTypeFieldUpdateOperationsInput | $Enums.SecurityEventType
    flowIntent?: NullableEnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent | null
    nginxRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuthAuditLogUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    emailAttempted?: NullableStringFieldUpdateOperationsInput | string | null
    eventType?: EnumSecurityEventTypeFieldUpdateOperationsInput | $Enums.SecurityEventType
    flowIntent?: NullableEnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent | null
    nginxRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AuthAuditLogUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    emailAttempted?: NullableStringFieldUpdateOperationsInput | string | null
    eventType?: EnumSecurityEventTypeFieldUpdateOperationsInput | $Enums.SecurityEventType
    flowIntent?: NullableEnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent | null
    nginxRequestId?: NullableStringFieldUpdateOperationsInput | string | null
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: NullableStringFieldUpdateOperationsInput | string | null
    userAgent?: NullableStringFieldUpdateOperationsInput | string | null
    metadata?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PasswordResetTokenUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    otpChallenge?: OtpChallengeUpdateOneRequiredWithoutPasswordResetTokenNestedInput
  }

  export type PasswordResetTokenUncheckedUpdateWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    otpChallengeId?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type PasswordResetTokenUncheckedUpdateManyWithoutUserInput = {
    id?: StringFieldUpdateOperationsInput | string
    otpChallengeId?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OauthPkceStateCreateManyRiskEvaluationInput = {
    id?: string
    stateHash: string
    codeVerifierEncrypted: string
    codeChallenge: string
    codeChallengeMethod?: string
    flowIntent: $Enums.AuthFlowIntent
    wasRiskChecked?: boolean
    redirectUri: string
    clientIp: string
    deviceFingerprintHash: string
    userAgent: string
    expiresAt: Date | string
    consumedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type OauthPkceStateUpdateWithoutRiskEvaluationInput = {
    id?: StringFieldUpdateOperationsInput | string
    stateHash?: StringFieldUpdateOperationsInput | string
    codeVerifierEncrypted?: StringFieldUpdateOperationsInput | string
    codeChallenge?: StringFieldUpdateOperationsInput | string
    codeChallengeMethod?: StringFieldUpdateOperationsInput | string
    flowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    wasRiskChecked?: BoolFieldUpdateOperationsInput | boolean
    redirectUri?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    userAgent?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    consumedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OauthPkceStateUncheckedUpdateWithoutRiskEvaluationInput = {
    id?: StringFieldUpdateOperationsInput | string
    stateHash?: StringFieldUpdateOperationsInput | string
    codeVerifierEncrypted?: StringFieldUpdateOperationsInput | string
    codeChallenge?: StringFieldUpdateOperationsInput | string
    codeChallengeMethod?: StringFieldUpdateOperationsInput | string
    flowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    wasRiskChecked?: BoolFieldUpdateOperationsInput | boolean
    redirectUri?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    userAgent?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    consumedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type OauthPkceStateUncheckedUpdateManyWithoutRiskEvaluationInput = {
    id?: StringFieldUpdateOperationsInput | string
    stateHash?: StringFieldUpdateOperationsInput | string
    codeVerifierEncrypted?: StringFieldUpdateOperationsInput | string
    codeChallenge?: StringFieldUpdateOperationsInput | string
    codeChallengeMethod?: StringFieldUpdateOperationsInput | string
    flowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    wasRiskChecked?: BoolFieldUpdateOperationsInput | boolean
    redirectUri?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    userAgent?: StringFieldUpdateOperationsInput | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    consumedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SignupRiskEvaluationCreateManyRiskOtpChallengeInput = {
    id?: string
    userId?: string | null
    emailNormalized?: string | null
    flowIntent: $Enums.AuthFlowIntent
    edgeRequestId: string
    wafBotScore?: number | null
    wafBotSignals?: SignupRiskEvaluationCreatewafBotSignalsInput | string[]
    wafIpReputation?: string | null
    wafSecurityAction: $Enums.WafSecurityAction
    wafChallengeType?: $Enums.WafChallengeType | null
    wafChallengeStatus?: $Enums.WafChallengeStatus
    wafRateLimitTriggered?: boolean
    nginxRequestId: string
    clientIp: string
    peerIp: string
    requestMethod: string
    requestUri: string
    connectionConcurrency?: number | null
    connectionLimitStatus: $Enums.NginxLimitStatus
    localRateLimitOutcome: $Enums.NginxLimitStatus
    gatewayRequestId: string
    gatewayRateLimitStatus: $Enums.GatewayDecisionStatus
    gatewayPolicyStatus: $Enums.GatewayPolicyStatus
    upstreamService?: string
    deviceFingerprintHash: string
    userAgent: string
    coarseLocation?: string | null
    isDisposableEmail?: boolean
    isRateOrSubnetSurge?: boolean
    totalRiskScore: number
    decision: $Enums.RiskDecision
    riskOtpPassed?: boolean | null
    createdAt?: Date | string
  }

  export type SignupRiskEvaluationUpdateWithoutRiskOtpChallengeInput = {
    id?: StringFieldUpdateOperationsInput | string
    emailNormalized?: NullableStringFieldUpdateOperationsInput | string | null
    flowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    edgeRequestId?: StringFieldUpdateOperationsInput | string
    wafBotScore?: NullableIntFieldUpdateOperationsInput | number | null
    wafBotSignals?: SignupRiskEvaluationUpdatewafBotSignalsInput | string[]
    wafIpReputation?: NullableStringFieldUpdateOperationsInput | string | null
    wafSecurityAction?: EnumWafSecurityActionFieldUpdateOperationsInput | $Enums.WafSecurityAction
    wafChallengeType?: NullableEnumWafChallengeTypeFieldUpdateOperationsInput | $Enums.WafChallengeType | null
    wafChallengeStatus?: EnumWafChallengeStatusFieldUpdateOperationsInput | $Enums.WafChallengeStatus
    wafRateLimitTriggered?: BoolFieldUpdateOperationsInput | boolean
    nginxRequestId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    peerIp?: StringFieldUpdateOperationsInput | string
    requestMethod?: StringFieldUpdateOperationsInput | string
    requestUri?: StringFieldUpdateOperationsInput | string
    connectionConcurrency?: NullableIntFieldUpdateOperationsInput | number | null
    connectionLimitStatus?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    localRateLimitOutcome?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    gatewayRequestId?: StringFieldUpdateOperationsInput | string
    gatewayRateLimitStatus?: EnumGatewayDecisionStatusFieldUpdateOperationsInput | $Enums.GatewayDecisionStatus
    gatewayPolicyStatus?: EnumGatewayPolicyStatusFieldUpdateOperationsInput | $Enums.GatewayPolicyStatus
    upstreamService?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    userAgent?: StringFieldUpdateOperationsInput | string
    coarseLocation?: NullableStringFieldUpdateOperationsInput | string | null
    isDisposableEmail?: BoolFieldUpdateOperationsInput | boolean
    isRateOrSubnetSurge?: BoolFieldUpdateOperationsInput | boolean
    totalRiskScore?: IntFieldUpdateOperationsInput | number
    decision?: EnumRiskDecisionFieldUpdateOperationsInput | $Enums.RiskDecision
    riskOtpPassed?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: IdentifierUpdateOneWithoutSignupRiskEvaluationsNestedInput
    oauthPkceStates?: OauthPkceStateUpdateManyWithoutRiskEvaluationNestedInput
  }

  export type SignupRiskEvaluationUncheckedUpdateWithoutRiskOtpChallengeInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    emailNormalized?: NullableStringFieldUpdateOperationsInput | string | null
    flowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    edgeRequestId?: StringFieldUpdateOperationsInput | string
    wafBotScore?: NullableIntFieldUpdateOperationsInput | number | null
    wafBotSignals?: SignupRiskEvaluationUpdatewafBotSignalsInput | string[]
    wafIpReputation?: NullableStringFieldUpdateOperationsInput | string | null
    wafSecurityAction?: EnumWafSecurityActionFieldUpdateOperationsInput | $Enums.WafSecurityAction
    wafChallengeType?: NullableEnumWafChallengeTypeFieldUpdateOperationsInput | $Enums.WafChallengeType | null
    wafChallengeStatus?: EnumWafChallengeStatusFieldUpdateOperationsInput | $Enums.WafChallengeStatus
    wafRateLimitTriggered?: BoolFieldUpdateOperationsInput | boolean
    nginxRequestId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    peerIp?: StringFieldUpdateOperationsInput | string
    requestMethod?: StringFieldUpdateOperationsInput | string
    requestUri?: StringFieldUpdateOperationsInput | string
    connectionConcurrency?: NullableIntFieldUpdateOperationsInput | number | null
    connectionLimitStatus?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    localRateLimitOutcome?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    gatewayRequestId?: StringFieldUpdateOperationsInput | string
    gatewayRateLimitStatus?: EnumGatewayDecisionStatusFieldUpdateOperationsInput | $Enums.GatewayDecisionStatus
    gatewayPolicyStatus?: EnumGatewayPolicyStatusFieldUpdateOperationsInput | $Enums.GatewayPolicyStatus
    upstreamService?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    userAgent?: StringFieldUpdateOperationsInput | string
    coarseLocation?: NullableStringFieldUpdateOperationsInput | string | null
    isDisposableEmail?: BoolFieldUpdateOperationsInput | boolean
    isRateOrSubnetSurge?: BoolFieldUpdateOperationsInput | boolean
    totalRiskScore?: IntFieldUpdateOperationsInput | number
    decision?: EnumRiskDecisionFieldUpdateOperationsInput | $Enums.RiskDecision
    riskOtpPassed?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    oauthPkceStates?: OauthPkceStateUncheckedUpdateManyWithoutRiskEvaluationNestedInput
  }

  export type SignupRiskEvaluationUncheckedUpdateManyWithoutRiskOtpChallengeInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: NullableStringFieldUpdateOperationsInput | string | null
    emailNormalized?: NullableStringFieldUpdateOperationsInput | string | null
    flowIntent?: EnumAuthFlowIntentFieldUpdateOperationsInput | $Enums.AuthFlowIntent
    edgeRequestId?: StringFieldUpdateOperationsInput | string
    wafBotScore?: NullableIntFieldUpdateOperationsInput | number | null
    wafBotSignals?: SignupRiskEvaluationUpdatewafBotSignalsInput | string[]
    wafIpReputation?: NullableStringFieldUpdateOperationsInput | string | null
    wafSecurityAction?: EnumWafSecurityActionFieldUpdateOperationsInput | $Enums.WafSecurityAction
    wafChallengeType?: NullableEnumWafChallengeTypeFieldUpdateOperationsInput | $Enums.WafChallengeType | null
    wafChallengeStatus?: EnumWafChallengeStatusFieldUpdateOperationsInput | $Enums.WafChallengeStatus
    wafRateLimitTriggered?: BoolFieldUpdateOperationsInput | boolean
    nginxRequestId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    peerIp?: StringFieldUpdateOperationsInput | string
    requestMethod?: StringFieldUpdateOperationsInput | string
    requestUri?: StringFieldUpdateOperationsInput | string
    connectionConcurrency?: NullableIntFieldUpdateOperationsInput | number | null
    connectionLimitStatus?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    localRateLimitOutcome?: EnumNginxLimitStatusFieldUpdateOperationsInput | $Enums.NginxLimitStatus
    gatewayRequestId?: StringFieldUpdateOperationsInput | string
    gatewayRateLimitStatus?: EnumGatewayDecisionStatusFieldUpdateOperationsInput | $Enums.GatewayDecisionStatus
    gatewayPolicyStatus?: EnumGatewayPolicyStatusFieldUpdateOperationsInput | $Enums.GatewayPolicyStatus
    upstreamService?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    userAgent?: StringFieldUpdateOperationsInput | string
    coarseLocation?: NullableStringFieldUpdateOperationsInput | string | null
    isDisposableEmail?: BoolFieldUpdateOperationsInput | boolean
    isRateOrSubnetSurge?: BoolFieldUpdateOperationsInput | boolean
    totalRiskScore?: IntFieldUpdateOperationsInput | number
    decision?: EnumRiskDecisionFieldUpdateOperationsInput | $Enums.RiskDecision
    riskOtpPassed?: NullableBoolFieldUpdateOperationsInput | boolean | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type UserSessionCreateManyTrustedDeviceInput = {
    id?: string
    userId: string
    familyId?: string
    clientIp: string
    deviceFingerprintHash: string
    isActive?: boolean
    revokedAt?: Date | string | null
    revokeReason?: $Enums.SessionRevokeReason | null
    lastActiveAt?: Date | string
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type UserSessionUpdateWithoutTrustedDeviceInput = {
    id?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokeReason?: NullableEnumSessionRevokeReasonFieldUpdateOperationsInput | $Enums.SessionRevokeReason | null
    lastActiveAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: IdentifierUpdateOneRequiredWithoutSessionsNestedInput
    refreshTokens?: RefreshTokenUpdateManyWithoutSessionNestedInput
  }

  export type UserSessionUncheckedUpdateWithoutTrustedDeviceInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokeReason?: NullableEnumSessionRevokeReasonFieldUpdateOperationsInput | $Enums.SessionRevokeReason | null
    lastActiveAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    refreshTokens?: RefreshTokenUncheckedUpdateManyWithoutSessionNestedInput
  }

  export type UserSessionUncheckedUpdateManyWithoutTrustedDeviceInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    clientIp?: StringFieldUpdateOperationsInput | string
    deviceFingerprintHash?: StringFieldUpdateOperationsInput | string
    isActive?: BoolFieldUpdateOperationsInput | boolean
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokeReason?: NullableEnumSessionRevokeReasonFieldUpdateOperationsInput | $Enums.SessionRevokeReason | null
    lastActiveAt?: DateTimeFieldUpdateOperationsInput | Date | string
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefreshTokenCreateManySessionInput = {
    id?: string
    userId: string
    familyId: string
    tokenHash: string
    parentTokenId?: string | null
    isRevoked?: boolean
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type RefreshTokenUpdateWithoutSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    user?: IdentifierUpdateOneRequiredWithoutRefreshTokensNestedInput
    parent?: RefreshTokenUpdateOneWithoutChildrenNestedInput
    children?: RefreshTokenUpdateManyWithoutParentNestedInput
  }

  export type RefreshTokenUncheckedUpdateWithoutSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    parentTokenId?: NullableStringFieldUpdateOperationsInput | string | null
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: RefreshTokenUncheckedUpdateManyWithoutParentNestedInput
  }

  export type RefreshTokenUncheckedUpdateManyWithoutSessionInput = {
    id?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    parentTokenId?: NullableStringFieldUpdateOperationsInput | string | null
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RefreshTokenCreateManyParentInput = {
    id?: string
    sessionId: string
    userId: string
    familyId: string
    tokenHash: string
    isRevoked?: boolean
    usedAt?: Date | string | null
    revokedAt?: Date | string | null
    expiresAt: Date | string
    createdAt?: Date | string
  }

  export type RefreshTokenUpdateWithoutParentInput = {
    id?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    session?: UserSessionUpdateOneRequiredWithoutRefreshTokensNestedInput
    user?: IdentifierUpdateOneRequiredWithoutRefreshTokensNestedInput
    children?: RefreshTokenUpdateManyWithoutParentNestedInput
  }

  export type RefreshTokenUncheckedUpdateWithoutParentInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    children?: RefreshTokenUncheckedUpdateManyWithoutParentNestedInput
  }

  export type RefreshTokenUncheckedUpdateManyWithoutParentInput = {
    id?: StringFieldUpdateOperationsInput | string
    sessionId?: StringFieldUpdateOperationsInput | string
    userId?: StringFieldUpdateOperationsInput | string
    familyId?: StringFieldUpdateOperationsInput | string
    tokenHash?: StringFieldUpdateOperationsInput | string
    isRevoked?: BoolFieldUpdateOperationsInput | boolean
    usedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    revokedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    expiresAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use IdentifierCountOutputTypeDefaultArgs instead
     */
    export type IdentifierCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = IdentifierCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use SignupRiskEvaluationCountOutputTypeDefaultArgs instead
     */
    export type SignupRiskEvaluationCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = SignupRiskEvaluationCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use OtpChallengeCountOutputTypeDefaultArgs instead
     */
    export type OtpChallengeCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = OtpChallengeCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use TrustedDeviceCountOutputTypeDefaultArgs instead
     */
    export type TrustedDeviceCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = TrustedDeviceCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use UserSessionCountOutputTypeDefaultArgs instead
     */
    export type UserSessionCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = UserSessionCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use RefreshTokenCountOutputTypeDefaultArgs instead
     */
    export type RefreshTokenCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = RefreshTokenCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use IdentifierDefaultArgs instead
     */
    export type IdentifierArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = IdentifierDefaultArgs<ExtArgs>
    /**
     * @deprecated Use SignupRiskEvaluationDefaultArgs instead
     */
    export type SignupRiskEvaluationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = SignupRiskEvaluationDefaultArgs<ExtArgs>
    /**
     * @deprecated Use OtpChallengeDefaultArgs instead
     */
    export type OtpChallengeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = OtpChallengeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use PasswordResetTokenDefaultArgs instead
     */
    export type PasswordResetTokenArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = PasswordResetTokenDefaultArgs<ExtArgs>
    /**
     * @deprecated Use TrustedDeviceDefaultArgs instead
     */
    export type TrustedDeviceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = TrustedDeviceDefaultArgs<ExtArgs>
    /**
     * @deprecated Use UserSessionDefaultArgs instead
     */
    export type UserSessionArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = UserSessionDefaultArgs<ExtArgs>
    /**
     * @deprecated Use RefreshTokenDefaultArgs instead
     */
    export type RefreshTokenArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = RefreshTokenDefaultArgs<ExtArgs>
    /**
     * @deprecated Use OauthPkceStateDefaultArgs instead
     */
    export type OauthPkceStateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = OauthPkceStateDefaultArgs<ExtArgs>
    /**
     * @deprecated Use OauthIdentityDefaultArgs instead
     */
    export type OauthIdentityArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = OauthIdentityDefaultArgs<ExtArgs>
    /**
     * @deprecated Use AuthAuditLogDefaultArgs instead
     */
    export type AuthAuditLogArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = AuthAuditLogDefaultArgs<ExtArgs>

  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}