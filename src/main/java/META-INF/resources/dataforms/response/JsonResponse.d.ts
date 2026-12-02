/**
 * @fileOverview {@link JsonResponse}クラスを記述したファイルです。
 */
/**
 * @class JsonResponse
 * JsonResponseの定数を定義するクラスです。
 */
export declare class JsonResponse {
    /**
     * 成功を示します。
     * @constant JsonResponse.SUCCESS
     */
    static get SUCCESS(): number;
    /**
     * バリデーションエラーを示します。
     * @constant JsonResponse.INVALID
     */
    static get INVALID(): number;
    /**
     * アプリケーション例外を示します。
     * @constant JsonResponse.APPLICATION_EXCEPTION
     */
    static get APPLICATION_EXCEPTION(): number;
    status: number | null;
    result: any;
    /**
     * コンストラクタ。
     */
    constructor();
}
//# sourceMappingURL=JsonResponse.d.ts.map