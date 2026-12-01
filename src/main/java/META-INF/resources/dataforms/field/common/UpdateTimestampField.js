/**
 * @fileOverview {@link UpdateTimestampField}クラスを記述したファイルです。
 */
'use strict';
import { TimestampField } from '../sqltype/TimestampField.js';
/**
 * @class UpdateTimestampField
 *
 * @extends TimestampField
 */
export class UpdateTimestampField extends TimestampField {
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
