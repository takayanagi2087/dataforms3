/**
 * @fileOverview {@link LoginIdField}クラスを記述したファイルです。
 */
'use strict';
import { VarcharField } from '../../../field/sqltype/VarcharField.js';
/**
 * @class LoginIdField
 * ユーザIDフィールドクラス。
 * @extends VarcharField
 */
export class LoginIdField extends VarcharField {
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
     * ページの各エレメントとの対応付け.
     */
    attach() {
        super.attach();
    }
}
