/**
 * @fileOverview {@link ErrorPage}クラスを記述したファイルです。
 */
import { BasePage } from '../base/page/BasePage.js';
/**
 * @class ErrorPage
 *
 * エラーメッセージページクラスです。
 * <pre>
 * エラーメッセージ表示ページです。
 * </pre>
 * @extends BasePage
 */
export declare class ErrorPage extends BasePage {
    /**
     * エラーメッセージ。
     */
    errorMessage: string;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
}
//# sourceMappingURL=ErrorPage.d.ts.map