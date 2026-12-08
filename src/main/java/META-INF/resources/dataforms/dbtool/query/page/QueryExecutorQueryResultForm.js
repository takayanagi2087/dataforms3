/**
 * @fileOverview QueryExecutorQueryResultFormクラスを記述したファイルです。
 */
'use strict';
import { QueryResultForm } from '../../../controller/QueryResultForm.js';
/**
 * @class QueryExecutorQueryResultForm
 *
 * @extends QueryResultForm
 */
export class QueryExecutorQueryResultForm extends QueryResultForm {
    headerHtml = null;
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
        this.headerHtml = null;
        super.attach();
    }
    /**
     * 問い合わせ結果を設定します。
     * @param queryResult 問い合わせ結果。
     */
    setQueryResult(queryResult) {
        logger.log('headerHtml=' + queryResult.headerHtml);
        logger.log('dataHtml=' + queryResult.dataHtml);
        logger.log('htmlTable=' + queryResult.htmlTable);
        const table = this.getComponent('queryResult');
        // mainDiv.queryResultForm.queryResult[0].
        table.fields = [];
        table.initField(queryResult.htmlTable.fieldList);
        for (let i = 0; i < table.fields.length; i++) {
            const f = table.fields[i];
            if (f !== undefined) {
                f.realId = 'mainDiv.queryResultForm.queryResult[0].' + f.id;
                for (let j = 0; j < f.validatorList.length; j++) {
                    f.validatorList[j].realId =
                        'mainDiv.queryResultForm.queryResult[0].' + f.validatorList[j].id;
                }
            }
        }
        table.trLine = queryResult.dataHtml;
        if (this.headerHtml !== queryResult.headerHtml) {
            logger.log('updateHeader');
            this.find('#queryResult thead tr').html(queryResult.headerHtml);
            table.setColumnSortEvent();
            this.headerHtml = queryResult.headerHtml;
        }
        super.setQueryResult(queryResult);
    }
}
