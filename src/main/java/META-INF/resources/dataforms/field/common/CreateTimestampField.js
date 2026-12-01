/**
 * @fileOverview {@link CreateTimestampField}クラスを記述したファイルです。
 */
'use strict';
import { TimestampField } from '../sqltype/TimestampField.js';
/**
 * @class CreateTimestampField
 *
 * @extends TimestampField
 */
export class CreateTimestampField extends TimestampField {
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
