/**
 * @fileOverview {@link MultiUploadField}クラスを記述したファイルです。
 */
import { UploadField } from './UploadField.js';
/**
 * @class MultiUploadField
 * ファイルフィールドクラス。
 * <pre>
 * 各種ファイルフィールドの基底クラスです。
 * </pre>
 * @extends UploadField
 */
export declare class MultiUploadField extends UploadField {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * ファイルの選択処理。
     * @param fld ファイルフィールド。
     */
    selectFile(fld: JQuery): void;
}
//# sourceMappingURL=MultiUploadField.d.ts.map