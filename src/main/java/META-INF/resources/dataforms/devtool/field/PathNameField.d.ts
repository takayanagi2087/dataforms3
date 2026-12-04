/**
 * @fileOverview PathNameFieldクラスを記述したファイルです。
 */
import { VarcharField } from '../../field/sqltype/VarcharField.js';
/**
 * @class PathNameField
 *
 * @extends VarcharField
 */
export declare class PathNameField extends VarcharField {
    /**
     * コンストラクタ。
     */
    constructor();
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach(): void;
    /**
     * 変更イベント処理を行います。
     * @param ev イベント情報。
     */
    protected onChange(ev: JQuery.ChangeEvent): void;
}
//# sourceMappingURL=PathNameField.d.ts.map