import { DATA_UPDATED_AT } from "../data/loadPlans";
import { hasAnyAffiliate } from "../lib/affiliate";

export function Footer() {
  return (
    <footer className="site-footer">
      <p>データ最終更新日: {DATA_UPDATED_AT}</p>
      {hasAnyAffiliate() && <p>【PR】本サイトには広告（アフィリエイトリンク）が含まれます。掲載順位は広告の有無で変わりません。</p>}
      <p>
        本サイトは非公式の比較サイトです。一部の値は公式ページ以外の情報をもとにしています。実際の料金・仕様は必ず各社の公式サイトでご確認ください。
      </p>
    </footer>
  );
}
