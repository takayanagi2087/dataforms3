/**
 * @fileOverview {@link DaoAndPageGeneratorEditForm}クラスを記述したファイルです。
 */

'use strict';

import { JsonResponse } from '../../../response/JsonResponse.js';
import { MessagesUtil } from '../../../util/MessagesUtil.js';
import { Field } from '../../../field/base/Field.js';
import { FunctionSelectField } from '../../field/FunctionSelectField.js';
import { HtmlTable } from '../../../htmltable/HtmlTable.js';
import { EditForm } from '../../../controller/EditForm.js';
import { Dialog } from '../../../controller/Dialog.js';
import { Page } from '../../../controller/Page.js';
import { ValidationError } from '../../../validator/ValidationError.js';
import { EditableHtmlTable } from '../../../htmltable/EditableHtmlTable.js';

/**
 * @class DaoAndPageGeneratorEditForm
 *
 * @extends EditForm
 */
export class DaoAndPageGeneratorEditForm extends EditForm {
	/**
	 * コンストラクタ。
	 */
	public constructor() {
		super();
	}

	/**
	 * HTMLエレメントとの対応付けを行います。
	 */
	public override attach(): void {
		super.attach();
		this.get("allErrorButton")!.on("click", () => {
			this.find("[id$='OverwriteMode']").each((_, el) => {
				$(el).val("error");
			});
		});
		this.get("allSkipButton")!.on("click", () => {
			this.find("[id$='OverwriteMode']").each((_, el) => {
				$(el).val("skip");
			});
		});
		this.get("allForceOverwriteButton")!.on("click", () => {
			this.find("[id$='OverwriteMode']").each((_, el) => {
				$(el).val("force");
			});
		});
		this.get("errorSkipButton")!.on("click", () => {
			this.find(".errorField").each((_, el) => {
				const id = $(el).attr(this.getIdAttribute()) as string;
				if (id.indexOf("ClassName") > 0) {
					const owmId = id.replace("ClassName", "ClassOverwriteMode");
					this.setFieldValue(owmId, "skip");
				}
			});
		});
		this.get("errorForceButton")!.on("click", () => {
			this.find(".errorField").each((_, el) => {
				const id = $(el).attr(this.getIdAttribute()) as string;
				if (id.indexOf("ClassName") > 0) {
					const owmId = id.replace("ClassName", "ClassOverwriteMode");
					this.setFieldValue(owmId, "force");
				}
			});
		});

		this.get("pagePattern")!.on("change", (ev) => {
			this.onChangePageType(ev);
		});
		this.get("pageClassName")!.on("change", (ev) => {
			this.onUpdateClassName($(ev.currentTarget));
		});
		this.get("listQueryButton")!.on("click", () => {
			this.onListQueryButton();
		});
		this.get("editQueryButton")!.on("click", () => {
			this.onEditQueryButton();
		});
		this.onChangePageType(null);
	}

	/**
	 * ページ動作の変更時の処理。
	 */
	protected onChangePagePattern(): void {
	}

	/**
	 * Form名称を更新します。
	 * @param pc ページクラス名フィールド。
	 */
	protected onUpdateClassName(pc: JQuery<HTMLElement>): void {
		const pcname = pc.val() as string;
		const n = pcname.replace(/Page$/, "");
		if (!this.get("daoClassName")!.prop("disabled")) {
			this.setFieldValue("daoClassName", n + "Dao");
		}
		if (!this.get("formClassName")!.prop("disabled")) {
			this.setFieldValue("formClassName", n + "Form");
		}
		if (!this.get("queryFormClassName")!.prop("disabled")) {
			this.setFieldValue("queryFormClassName", n + "QueryForm");
		}
		if (!this.get("queryResultFormClassName")!.prop("disabled")) {
			this.setFieldValue("queryResultFormClassName", n + "QueryResultForm");
		}
		if (!this.get("editFormClassName")!.prop("disabled")) {
			this.setFieldValue("editFormClassName", n + "EditForm");
		}
	}

	/**
	 *ページタイプの変更処理。
	 * @param ev イベント情報。
	 */
	protected onChangePageType(ev: Event | JQuery.TriggeredEvent | null): void {
		logger.log("ev=", ev);
		const pagePattern = this.get("pagePattern")!.val() as string;
		if (pagePattern != null && pagePattern.length > 0) {
			// ページの説明
			const v = this.get("pagePattern")!.val() as string;
			logger.log("pagePatten=" + v);
			if (v != null && v.length > 0) {
				this.find("div.pageDesc").hide();
				const did = "desc" + v.substring(2);
				logger.log("did=" + did);
				this.get(did)!.show();
			}

			const queryFormSelect = pagePattern.charAt(2);
			const listFormSelect = pagePattern.charAt(3);
			const editFormSelect = pagePattern.charAt(4);

			if (queryFormSelect == "0" && listFormSelect == "0" && editFormSelect == "0") {
				this.get("formClassName")!.prop("disabled", false);
				this.get("formClassOverwriteMode")!.prop("disabled", false);
				this.find(".queryForm").prop("disabled", true);
				this.find(".listForm").prop("disabled", true);
				this.find(".editForm").prop("disabled", true);
				this.get("daoPackageName")!.prop("disabled", true);
				this.get("daoClassName")!.prop("disabled", true);
				this.get("daoClassOverwriteMode")!.prop("disabled", true);
				this.find(".multiRecoedQueryList").hide();
				this.get("queryFormClassName")!.val("");
				this.get("queryResultFormClassName")!.val("");
				this.get("editFormClassName")!.val("");
			} else {
				const pcname = this.get("pageClassName")!.val() as string;
				const n = pcname.replace(/Page$/, "");
				this.get("formClassName")!.prop("disabled", true);
				this.get("formClassOverwriteMode")!.prop("disabled", true);
				this.find(".listQueryCondition").hide();
				this.find(".editQueryCondition").hide();
				this.find(".noNextForm").hide();
				this.get("daoPackageName")!.prop("disabled", false);
				this.get("daoClassName")!.prop("disabled", false);
				this.get("daoClassOverwriteMode")!.prop("disabled", false);
				if ("1" == queryFormSelect) {
					this.find(".queryForm").prop("disabled", false);
					if ("1" == listFormSelect) {
						this.find(".listQueryCondition").show();
					} else if ("1" == editFormSelect || "2" == editFormSelect) {
						this.find(".editQueryCondition").show();
					} else {
						this.find(".noNextForm").show();
					}
					this.get("queryFormClassName")!.val(n + "QueryForm");
					this.find(".queryForm").prop("disabled", false);
				} else {
					this.find(".queryForm").prop("disabled", true);
					this.get("queryFormClassName")!.val("");
				}
				if (listFormSelect == "0") {
					this.find(".queryResultFormDesc").hide();
					this.find(".listForm").prop("disabled", true);
					this.get("queryResultFormClassName")!.val("");
				} else {
					this.find(".queryResultFormDesc").show();
					this.find(".listForm").prop("disabled", false);
					this.get("queryResultFormClassName")!.val(n + "QeuryResultForm");
				}
				if (editFormSelect == "0") {
					this.find(".editFormDesc").hide();
					this.find(".editQueryCondition1").hide();
					this.find(".editForm").prop("disabled", true);
					this.get("editFormClassName")!.val("");
				} else {
					this.find(".editFormDesc").show();
					if (listFormSelect == "1") {
						this.find(".editQueryCondition1").show();
					}
					this.find(".editForm").prop("disabled", false);
					this.get("editFormClassName")!.val(n + "EditForm");
				}
				if (editFormSelect == "1") {
					this.find(".multiRecoedQueryList").show();
				} else {
					this.find(".multiRecoedQueryList").hide();
				}
			}
		}
	}

	/**
	 * フォームのパッケージを設定する。
	 * @param jq イベントが発生した要素。
	 */
	protected setPackageName(jq: JQuery<HTMLElement>): void {
		logger.log("setPackageName=", jq);
		const packageName = this.get("packageName")!.val() as string;
		logger.log("packageName=" + packageName);
		this.find(".packageName").each((_, el) => {
			$(el).text(packageName);
		});
		const func = this.get("functionSelect")!.val() as string;
		this.find(".funcName").each((_, el) => {
			$(el).text(func);
		});
	}

	/**
	 * 一覧問合せフィールド設定。
	 */
	protected onListQueryButton(): void {
		const json = this.get("listQueryConfig")!.val() as string;
		const conf = JSON.parse(json);
		logger.log("conf=" + json);
		const page = this.parent as Page;
		const fieldListDialog = page.getComponent("fieldListDialog") as Dialog;
		logger.log("fieldListDialog=", fieldListDialog);
		const pkg = this.get("listQueryPackageName")!.val() as string;
		const cls = this.get("listQueryClassName")!.val() as string;
		if (pkg.length > 0 && cls.length > 0) {
			fieldListDialog.showModal({
				title: MessagesUtil.getMessage("daoandpagegenerator.listfielddialog"),
				width: 1024,
				targetClass: pkg + "." + cls,
				listQuery: true,
				conf: conf,
				setFunc: (setJson: string) => {
					const confField = this.getComponent("listQueryConfig") as Field;
					confField.setValue(setJson);
				}
			});
		}
	}

	/**
	 * 編集問合せフィールド設定。
	 */
	protected onEditQueryButton(): void {
		const json = this.get("editQueryConfig")!.val() as string;
		const conf = JSON.parse(json);
		const page = this.parent as Page;
		const fieldListDialog = page.getComponent("fieldListDialog") as Dialog;
		logger.log("fieldListDialog=", fieldListDialog);
		const pkg = this.get("editQueryPackageName")!.val() as string;
		const cls = this.get("editQueryClassName")!.val() as string;
		logger.log("pkg=" + pkg + ", cls=" + cls);
		if (pkg.length > 0 && cls.length > 0) {
			fieldListDialog.showModal({
				title: MessagesUtil.getMessage("daoandpagegenerator.editfielddialog"),
				width: 1024,
				targetClass: pkg + "." + cls,
				listQuery: false,
				conf: conf,
				setFunc: (setJson: string) => {
					const confField = this.getComponent("editQueryConfig") as Field;
					confField.setValue(setJson);
				}
			});
		}
	}

	/**
	 * フィールドのデフォルト設定を取得する。
	 * @param cls クラス名。
	 * @param cfgid 設定情報フィールドID。
	 */
	private async getFieldInfo(cls: string, cfgid: string): Promise<void> {
		const m = this.getWebMethod("getFieldConfig");
		const r = await m.execute("c=" + cls);
		if (r.status == JsonResponse.SUCCESS) {
			this.get(cfgid)!.val(JSON.stringify(r.result));
		}
	}

	/**
	 * 複数レコード問合せテーブルのフィールド情報取得処理。
	 * @param cls クラス名。
	 * @param mtbl 複数レコード問合せテーブル。
	 * @param idx 行インデックス。
	 * @param cfgid 設定情報フィールドID。
	 */
	private async getFieldInfo2(cls: string, mtbl: EditableHtmlTable, idx: number, cfgid: string): Promise<void> {
		const m = this.getWebMethod("getFieldConfig");
		const r = await m.execute("c=" + cls);
		if (r.status == JsonResponse.SUCCESS) {
			mtbl.getRowField(idx, cfgid).setValue(JSON.stringify(r.result));
		}
	}

	/**
	 * フィールドのデフォルト設定を取得する。
	 * @param id フィールドID。
	 */
	public getFieldConfig(id: string): void {
		if ("listQueryClassName" == id) {
			const pkg = this.get("listQueryPackageName")!.val() as string;
			const cls = this.get("listQueryClassName")!.val() as string;
			void this.getFieldInfo(pkg + "." + cls, "listQueryConfig");
		} else if ("editQueryClassName" == id) {
			const pkg = this.get("editQueryPackageName")!.val() as string;
			const cls = this.get("editQueryClassName")!.val() as string;
			void this.getFieldInfo(pkg + "." + cls, "editQueryConfig");
		} else {
			// テーブルの場合
			const mtbl = this.getComponent("multiRecordQueryList") as EditableHtmlTable;
			const idx = mtbl.getRowIndex(id);
			const pkg = mtbl.getRowField(idx, "packageName").getValue() as string;
			const cls = mtbl.getRowField(idx, "queryClassName").getValue() as string;
			void this.getFieldInfo2(pkg + "." + cls, mtbl, idx, "queryConfig");
		}
	}

	/**
	 * 各フィールドにデータを設定します。
	 * <pre>
	 * 新規モードの場合、削除ボタンを隠します。
	 * </pre>
	 * @param data フォームデータ.
	 *
	 */
	public override setFormData(data: Record<string, unknown>): void {
		super.setFormData(data);
		const functionSelect = this.get("functionSelect")!.val() as string;
		const packageName = this.get("packageName")!.val() as string;
		this.find(".funcName").each((_, el) => {
			$(el).text(functionSelect);
		});
		this.find(".packageName").each((_, el) => {
			$(el).text(packageName);
		});
		const listQueryPackageName = this.get("listQueryPackageName")!.val() as string;
		if (listQueryPackageName.length > 0) {
			const sel = this.getComponent("listQueryFunctionSelect") as FunctionSelectField;
			logger.log("listPackageName=" + listQueryPackageName, sel);
			sel.selectPackage(listQueryPackageName);
		}
		const editQueryPackageName = this.get("editQueryPackageName")!.val() as string;
		if (editQueryPackageName.length > 0) {
			const sel = this.getComponent("editQueryFunctionSelect") as FunctionSelectField;
			logger.log("editQueryPackageName=" + editQueryPackageName, sel);
			sel.selectPackage(editQueryPackageName);
		}
		this.onChangePageType(null);
		const multiRecordQueryList = this.getComponent("multiRecordQueryList") as EditableHtmlTable;
		for (let i = 0; i < multiRecordQueryList.getRowCount(); i++) {
			const sel = multiRecordQueryList.getRowField(i, "functionSelect") as FunctionSelectField;
			const pkg = multiRecordQueryList.getRowField(i, "packageName").getValue() as string;
			sel.selectPackage(pkg);
		}
		if (multiRecordQueryList.getRowCount() > 0) {
			this.find("[id$='\\.fieldButton']").on("click", (ev) => {
				this.onFieldButton(ev);
			});
		}
		this.onChangePagePattern();
	}

	/**
	 * フィールド設定ボタンの処理。
	 */
	public onFieldButton(ev: JQuery.TriggeredEvent): void {
		logger.log("ev=", ev);
		const multiRecordQueryList = this.getComponent("multiRecordQueryList") as HtmlTable;
		const pkg = multiRecordQueryList.getSameRowField($(ev.currentTarget), "packageName").val() as string;
		const cls = multiRecordQueryList.getSameRowField($(ev.currentTarget), "queryClassName").val() as string;
		const confField = multiRecordQueryList.getSameRowField($(ev.currentTarget), "queryConfig");
		const json = confField.val() as string;
		const conf = JSON.parse(json);
		logger.log("conf=", conf);
		const page = this.parent as Page;
		const fieldListDialog = page.getComponent("fieldListDialog") as Dialog;
		logger.log("fieldListDialog=", fieldListDialog);
		logger.log("pkg=" + pkg + ", cls=" + cls);
		if (pkg.length > 0 && cls.length > 0) {
			fieldListDialog.showModal({
				title: MessagesUtil.getMessage("daoandpagegenerator.editfielddialog"),
				width: 1024,
				targetClass: pkg + "." + cls,
				listQuery: false,
				conf: conf,
				setFunc: (setJson: string) => {
					logger.log("*** json=" + setJson);
					logger.log("confField=", confField);
					confField.val(setJson);
				}
			});
		}
	}

	/**
	 * フォームのバリデーション。
	 * <pre>
	 * フォーム内のフィールド関連チェックを実装します。
	 * </pre>
	 */
	public override validateForm(): ValidationError[] {
		const list = super.validateForm() as ValidationError[];
		if (list.length == 0) {
			const json = this.get("editQueryConfig")!.val() as string;
			if (json.length > 0) {
				const flist = JSON.parse(json);
				logger.log("editFieldList=", flist);
			}
			let qfc = this.get("queryFormClassName")!.val() as string;
			if (this.get("queryFormClassName")!.prop("disabled")) {
				qfc = "";
			}
			let qrfc = this.get("queryResultFormClassName")!.val() as string;
			if (this.get("queryResultFormClassName")!.prop("disabled")) {
				qrfc = "";
			}
			if (qfc.length > 0 || qrfc.length > 0) {
				const lqc = this.get("listQueryClassName")!.val() as string;
				if (lqc.length == 0) {
					const fn = this.find("label[for='listQueryClassName']").text();
					list.push(new ValidationError("listQueryClassName", MessagesUtil.getMessage("error.required", fn)));
				}
			}
			let efc = this.get("editFormClassName")!.val() as string;
			if (this.get("editFormClassName")!.prop("disabled")) {
				efc = "";
			}
			if (efc.length > 0) {
				const eqc = this.get("editQueryClassName")!.val() as string;
				if (eqc.length == 0) {
					const fn = this.find("label[for='editQueryClassName']").text();
					list.push(new ValidationError("editQueryClassName", MessagesUtil.getMessage("error.required", fn)));
				}
			}
		}
		return list;
	}

	// 独自のWebメソッドを呼び出す場合は、以下のコードを参考にしてください。
	/**
	 * Webメソッドの呼び出しサンプル。
	 *
	 */
/*
	async callWebMethod() {
		try {
			if (this.validate()) {
				let r = await this.submit("webMethod");
				this.parent.resetErrorStatus();
				if (r.status == JsonResponse.SUCCESS) {
					// TODO:成功時の処理を記述します。
					// 応答情報をログ表示
					logger.dir(r);
				} else {
					this.parent.setErrorInfo(this.getValidationResult(r), this);
				}
			}
		} catch (e) {
			currentPage.reportError(e);
		}
	}
*/


	// フォームの計算処理を行う場合、以下の処理を参考にしてください。
	/**
	 * 計算イベント処理を行います。
	 * <pre>
	 * 計算イベントフィールドが更新された場合、このメソッドが呼び出されます。
	 * データ入力時の自動計算が必要な場合このメソッドをオーバーライドしてください。
	 * </pre>
	 * @param element イベントが発生した要素。初期表示の時等特定フィールドが要因でない場合はnullが設定されます。
	 *
	 */
/*
	onCalc(element) {
	}
*/


	// フォームの各種動作をカスタマイズするには以下のメソッドをオーバーライドしてください。


	/**
	 * 編集モードにします。
	 * <pre>
	 * 各フィールドを編集可能状態にします。
	 * </pre>
	 */
/*
	toEditMode() {
		super.toEditMode();
	}
*/

	/**
	 * 確認モードにします。
	 * <pre>
	 * 各フィールドを編集不可状態にします。
	 * </pre>
	 */
/*
	toConfirmMode() {
		super.toConfirmMode();
	}
*/

	/**
	 * 確認ボタンのイベント処理を行います。
	 * <pre>
	 * 対応するFormのconfirmメソッドを呼び出し、問題なければ確認モードに遷移します。
	 * ファイルアップロードフィールドはサーバーに送信されません。
	 * </pre>
	 */
/*
	confirm() {
		super.confirm();
	}
*/
	/**
	 * 新規登録モードにします。
	 * <pre>
	 * 対応するEditFormのgetNewDataを呼び出し、初期データを取得します。
	 * 各フィールドに取得データを設定し、編集モードにします。
	 * </pre>
	 */
/*
	newData() {
		super.newData();
	}
*/

	/**
	 * 更新登録モードにします。
	 * <pre>
	 * 対応するEditFormのgetDataを呼び出し、編集対象データを取得します。
	 * 各フィールドに取得データを設定し、編集モードにします。
	 * </pre>
	 */
/*
	updateData() {
		super.updateData();
	}
*/

	/**
	 * データを参照登録します。
	 * <pre>
	 * 対応するEditFormのgetReferDataを呼び出し、参照対象データを取得します。
	 * 各フィールドに取得データを設定し、編集モードにします。
	 * </pre>
	 *
	 */
/*
	referData() {
		super.referData();
	}
*/
	/**
	 * データを参照します。
	 * <pre>
	 * 対応するEditFormのgetDataを呼び出し、参照対象データを取得します。
	 * 各フィールドに取得データを設定し、参照モードにします。
	 * </pre>
	 */
/*
	viewData() {
		super.viewData();
	}
*/

	/**
	 * 保存や削除後の画面状態遷移を行います。
	 */
/*
	changeStateForAfterUpdate() {
		super.changeStateForAfterUpdate();
	}
*/

	/**
	 * 保存ボタンのイベント処理を行います。
	 * <pre>
	 * 対応するFormのsaveメソッドを呼び出し、保存処理を行います。
	 * ファイルアップロードフィールドもサーバーに送信されます。
	 * </pre>
	 */
/*
	save() {
		super.save();
	}
*/

	/**
	 * 保存ボタンのイベント処理を行います。
	 * <pre>
	 * 対応するEditFormのdeleteメソッドを呼び出し、保存処理を行います。
	 * </pre>
	 */
/*
	del() {
		super.del();
	}
*/
}
