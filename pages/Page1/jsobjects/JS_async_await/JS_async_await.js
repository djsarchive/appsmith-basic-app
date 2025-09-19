export default {
	myCountry() {
		get_Country_2.run().then(dt => {
			showAlert("" + dt[0].country)
		})
		showAlert("HI")
	},
	async newFunc(){
		const country = await get_Country_2.run()
		await showAlert("" + country[0].country)
		await showAlert("HI")
	},
	async demoDependency() {
		let resp = await get_Country_2.run()
		const country = resp[0].country
		let count = await get_user_byCount.run({ country })
		return count
	}
}