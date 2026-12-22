package jp.dataforms.fw.devtool.expwebres.page;

import java.util.Map;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import jp.dataforms.fw.annotation.WebMethod;
import jp.dataforms.fw.controller.QueryForm;
import jp.dataforms.fw.field.common.FlagField;
import jp.dataforms.fw.field.sqltype.VarcharField;
import jp.dataforms.fw.response.JsonResponse;
import jp.dataforms.fw.response.Response;
import jp.dataforms.fw.servlet.DataFormsServlet;
import jp.dataforms.fw.util.TypeScriptExportUtil;

/**
 * Webリソースの問い合わせフォームクラス。
 */
public class ExportWebResourceQueryForm extends QueryForm {
	/**
	 * Logger.
	 */
	private static Logger logger = LogManager.getLogger(ExportWebResourceQueryForm.class);
	
	/**
	 * コンストラクタ。
	 */
	public ExportWebResourceQueryForm() {
		super();
		this.addField(new VarcharField("fileName", 1024)).setComment("ファイル名");
		this.addField(new FlagField("regexpFlag")).setComment("正規表現を使用する。");
	}
	
	/**
	 * TypeScriptライブラリをプロジェクトにエクスポートします。
	 * @param p パラメータ。
	 * @return 応答情報。
	 * @throws Exception 例外。
	 */
	@WebMethod
	public Response exportTsLib(final Map<String, Object> p) throws Exception {
		var conf = DataFormsServlet.getConf();
		var tslib = conf.getDevelopmentTool().getProjectPath() + "/tslib";
		logger.debug("tslib=" + tslib);
		TypeScriptExportUtil.exportTypeScriptSrc(tslib);
		return new JsonResponse(JsonResponse.SUCCESS, "");
	}
}
