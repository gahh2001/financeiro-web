import { BarChart } from '@mui/x-charts/BarChart';
import { ChartsReferenceLine } from '@mui/x-charts/ChartsReferenceLine';
import { FC } from 'react';
import { ICategoriasComparacaoProps } from '../../interfaces/ICategoriasComparacaoProps';
import { amountBarLabel, chartLabelStyle, formatChartAmount } from '../../utils/ChartUtils';

const CategoriasComparacao: FC<ICategoriasComparacaoProps> = (props: ICategoriasComparacaoProps) => {
	const highlightScope = {
		highlighted: 'series',
		faded: 'global',
	} as const;

	const series = props.comparacoes?.map((s) => ({ ...s, highlightScope }));
	const singleSeriesData = props.comparacoes?.length === 1 ? props.comparacoes[0].data : [];
	const monthlyAverage = singleSeriesData.length
		? singleSeriesData.reduce((sum, amount) => sum + amount, 0) / singleSeriesData.length
		: null;

	return (
		<div className='card'>
			<div className="titulo">
				Comparações
			</div>
			{montaGrafico()}
		</div>
	);

	function montaGrafico() {
		return series && props.comparacoes && props.comparacoes.length
		? <div className="grafic">
			<BarChart
				barLabel={amountBarLabel}
				sx={chartLabelStyle}
				xAxis={[
					{
					id: 'barCategories',
					data: props.agrupamentosMes,
					scaleType: 'band',
					},
				]}
				series={series}
				margin={{
					left: 45,
					right: 10,
					top: 100,
					bottom: 25,
				}}
			>
				{monthlyAverage !== null &&
					<ChartsReferenceLine
						y={monthlyAverage}
						label={`Média: ${formatChartAmount(monthlyAverage)}`}
						labelAlign="end"
						lineStyle={{ stroke: "#0085FF", strokeDasharray: "6 4", strokeWidth: 2 }}
						labelStyle={{ fill: "#0085FF", fontSize: 12, fontWeight: "bold", stroke: "#2f2f31", strokeWidth: 4, paintOrder: "stroke" }}
					/>}
			</BarChart>
		</div>
		: <div className='mensagem'>
			Nenhum registro para este período!
		</div>
	}
}

export default CategoriasComparacao;