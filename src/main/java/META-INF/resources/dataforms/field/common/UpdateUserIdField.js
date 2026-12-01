/**
 * @fileOverview {@link UpdateUserIdField}クラスを記述したファイルです。
 */
'use strict';
import { BigintField } from '../sqltype/BigintField.js';
/**
 * @class UpdateUserIdField
 *
 * @extends BigintField
 */
export class UpdateUserIdField extends BigintField {
    /**
     * コンストラクタ。
     */
    constructor() {
        super();
    }
    /**
     * HTMLエレメントとの対応付けを行います。
     */
    attach() {
        super.attach();
    }
}
