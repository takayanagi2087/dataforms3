/**
 * @fileOverview {@link ClassNameValidator}クラスを記述したファイルです。
 */
import { RegexpValidator } from '../../validator/RegexpValidator.js';
/**
 * @class ClassNameValidator
 *
 * @extends RegexpValidator
 */
export declare class ClassNameValidator extends RegexpValidator {
    /**
     * クラスタイプ。
     */
    classType: string;
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * エラーメッセージを取得します。
     * @returns {String} エラーメッセージ。
     */
    getMessage(dspname: string): string;
}
//# sourceMappingURL=ClassNameValidator.d.ts.map