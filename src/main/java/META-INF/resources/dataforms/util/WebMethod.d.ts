/**
 * @fileOverview {@link WebMethod}クラスを記述したファイルです。
 */
import { JsonResponse } from '../response/JsonResponse.js';
type WebMethodParam = string | FormData | Record<string, unknown> | null | undefined;
/**
 * @class WebMethod
 *
 * async, await対応のサーバメソッドクラス。
 * @prop serverUrl location.pathnameの値。
 * @prop method メソッド名。
 * @prop init fetchのinitパラメータ。
 * 初期設定は以下になっています。
 * 	method: "POST"
 * 	mode: "cors"
 * 	cache: "no-cache"
 * 	credentials: "same-origin"
 * 	redirect: "follow"
 * 	headers:
 * @prop {String} contentType 応答のcontent-type。
 *
 */
export declare class WebMethod {
    private static get PARAM_TYPE_URLENCODED();
    private static get PARAM_TYPE_JSON();
    private static get PARAM_TYPE_FORM_DATA();
    private serverUrl;
    private method;
    private contentType;
    private init;
    headers: Headers | null;
    private paramType?;
    constructor(m: string);
    /**
     * アプリケーション例外発生時の処理です。
     */
    protected onCatchApplicationException(data: JsonResponse): Promise<never | void>;
    /**
     * システム例外発生時の処理を行います。
     */
    protected onCatchError(): void;
    /**
     * 送信するパラメータを設定します。
     */
    protected setInitBody(method: string, param: Exclude<WebMethodParam, null | undefined>): string;
    /**
     * サーバー上のメソッドをfetch APIを使用して呼び出します。
     */
    protected callMethod(method: string, param: WebMethodParam): Promise<Response | undefined>;
    /**
     * Responseに応じた適切なオブジェクトを取得します。
     */
    protected getResponseObject(r: Response): Promise<JsonResponse | Record<string, unknown> | string | Blob | null>;
    /**
     * 非同期メソッドを呼び出します。
     */
    execute(param: WebMethodParam): Promise<any>;
    /**
     * UPLOADフォームかどうかを判定します。
     */
    /**
     * 指定したformをメソッドに対してPostします。
     */
    submit(form: JQuery): Promise<JsonResponse | Record<string, unknown> | string | Blob | null>;
    /**
     * ファイルアップロードなしでPostします。
     */
    submitWithoutFile(form: JQuery): Promise<JsonResponse | Record<string, unknown> | string | Blob | null>;
    /**
     * FormData形式でPostします。
     */
    submitWithFile(form: JQuery): Promise<JsonResponse | Record<string, unknown> | string | Blob | null>;
}
export {};
//# sourceMappingURL=WebMethod.d.ts.map