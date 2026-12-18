import express from 'express'
import pool from './db.js'
class ServiceFile{

    // FETCH DATA
    getDataService = async() =>{
        
        const client = await pool.connect()
        try {

            await client.query('BEGIN')
            await client.query(
                `CALL  sales_data_ad(
                $1::VARCHAR,
                $2::VARCHAR,
                $3::INT,
                $4::INT,
                $5::REFCURSOR)`,
                ['GET_DATA',null,null,null,'sales_cursor']
            );
            const result = await client.query(
                "FETCH ALL FROM sales_cursor"
            );
            await client.query('COMMIT');
            return {
                statusCode : 200,
                message : "data fetched successfully",
                records : result.rows
            }
            
        } catch (error) {
            await client.query('ROLLBACK')
            return{
                statusCode:500,
                message:error

            }
            console.log(error)
            
        }
        finally{
            client.release()
        }
    }


    // POST DATA 
    postDataService = async(body) =>{

        const client = await pool.connect()
        try {
            const product = body.product;
            const quantity = body.quantity;

            await client.query('BEGIN')
            await client.query(
                `CALL  sales_data_ad(
                $1::VARCHAR,
                $2::VARCHAR,
                $3::INT,
                $4::INT,
                $5::REFCURSOR)`,
                ['INSERT_DATA',product,quantity,null,'sales_cursor']
            );
            await client.query('COMMIT');
            return {
                statusCode : 200,
                message : "data inserted successfully",
            }
            
        } catch (error) {
            await client.query('ROLLBACK')
            return{
                statusCode:500,
                message:error
            }
            console.log(error) 
        }
        finally{
            client.release()
        }
    }


    // UPDATE DATA 
    updateDataService = async(body) =>{

        const client = await pool.connect()
        try {
            const productId = body.productId;
            const product = body.product;
            const quantity = body.quantity;

            await client.query('BEGIN')
            await client.query(
                `CALL  sales_data_ad(
                $1::VARCHAR,
                $2::VARCHAR,
                $3::INT,
                $4::INT,
                $5::REFCURSOR)`,
                ['UPDATE_DATA',product,quantity,productId,'sales_cursor']
            );
            await client.query('COMMIT');
            return {
                statusCode : 200,
                message : "data updated successfully",
            }
            
        } catch (error) {
            console.log(error);
            
            await client.query('ROLLBACK')
            return{
                statusCode:500,
                message:error
            }
            console.log(error) 
        }
        finally{
            client.release()
        }
    }

}

export default ServiceFile