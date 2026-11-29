import { AddCircleOutlineRounded, RemoveCircleOutlineRounded, TrendingDown, TrendingUp } from '@mui/icons-material';
import { LinearProgress } from '@mui/material';
import { FC } from 'react';
import { ICategoriasInformacoesGeraisProps } from '../../interfaces/ICategoriasInformacoesGeraisProps';

const incomeColor = "#42B84A";
const expenseColor = "#AD4331";
const warningColor = "#E0A526";

const CategoriasDesempenho: FC<ICategoriasInformacoesGeraisProps> = (props: ICategoriasInformacoesGeraisProps) => {
	const spentPercentage = props.medias?.porcentagem ?? 0;
	const spentPercentageColor = getSpentPercentageColor();

	return (
		<div className="cards-grid">
			{props.medias ?
			<>
				<div className='card performance-card'>
					<div className="titulo">
						Destaques
					</div>
					<div className="performance-items">
						<div className="performance-item">
							<TrendingUp sx={{ color: incomeColor }} fontSize="large"/>
							<div className="performance-text">
								<span className="performance-label">Categoria com mais rendimentos</span>
								<span className="performance-value">{props.medias.categoriaMaisGasta}</span>
							</div>
						</div>
						<div className="performance-item">
							<TrendingDown sx={{ color: expenseColor }} fontSize="large"/>
							<div className="performance-text">
								<span className="performance-label">Categoria com mais despesas</span>
								<span className="performance-value">{props.medias.categoriaMenosGasta}</span>
							</div>
						</div>
					</div>
				</div>
				<div className='card performance-card'>
					<div className="titulo">
						Médias mensais
					</div>
					<div className="performance-items">
						<div className="performance-item">
							<AddCircleOutlineRounded sx={{ color: incomeColor }} fontSize="large"/>
							<div className="performance-text">
								<span className="performance-label">Rendimento médio</span>
								<span className="performance-value" style={{ color: incomeColor }}>
									${formatAmount(props.medias.ganhoMedia)}
								</span>
							</div>
						</div>
						<div className="performance-item">
							<RemoveCircleOutlineRounded sx={{ color: expenseColor }} fontSize="large"/>
							<div className="performance-text">
								<span className="performance-label">Gasto médio</span>
								<span className="performance-value" style={{ color: expenseColor }}>
									${formatAmount(props.medias.gastomedia)}
								</span>
							</div>
						</div>
						<div className="performance-item spent-percentage">
							<div className="performance-text">
								<span className="performance-label">Renda comprometida com despesas</span>
								<span className="performance-value" style={{ color: spentPercentageColor }}>
									{spentPercentage.toFixed(0)}%
								</span>
							</div>
							<LinearProgress
								variant="determinate"
								value={Math.min(spentPercentage, 100)}
								sx={{
									height: 8,
									borderRadius: 4,
									backgroundColor: "#2f2f31",
									'& .MuiLinearProgress-bar': { backgroundColor: spentPercentageColor, borderRadius: 4 }
								}}
							/>
						</div>
					</div>
				</div>
			</>
			: <div className='card performance-card'>
				<div className="titulo">
					Desempenho
				</div>
				<div className="mensagem">
					Nenhum registro para este período!
				</div>
			</div>}
		</div>
	);

	function getSpentPercentageColor() {
		if (spentPercentage < 70) {
			return incomeColor;
		}
		return spentPercentage < 100 ? warningColor : expenseColor;
	}

	function formatAmount(amount: number) {
		return amount.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
	}
}

export default CategoriasDesempenho;