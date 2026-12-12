<?php
/** @noinspection PhpUndefinedFieldInspection */

namespace App\Http\Resources\Manufacture\Cells\Blocks\Manage;

use App\Models\Manufacture\Cells\Block\BlockCollection;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class BlockTaskLineBlockCollectionResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id'               => $this->id,
            'code_1c'          => $this->code_1c,
            'name'             => $this->name,
            'unit'             => $this->unit,
            'length'           => $this->length,
            'manuf_line'       => $this->line,
            'manuf_line_alt'   => (string)($this->line_alt ?? BlockCollection::LINE_0),
            'manuf_line_alt_2' => (string)($this->line_alt_2 ?? BlockCollection::LINE_0),
            'priority_1'       => $this->priority,
            'priority_2'       => $this->priority_2,
            'priority_3'       => $this->priority_3,
            'productivity'     => $this->productivity,

            'kdb' => [
                'id'          => $this->kdbDoc?->id,
                'kdb'         => $this->kdbDoc?->kdb,
                'file_path'   => $this->kdbDoc?->file_path,
                'description' => $this->kdbDoc?->description,
                //'created_at'  => $this->created_at,
                //'updated_at'  => $this->updated_at,
            ],

            //'kdb'    => $this->kdbDoc?->kdb,
            //'kdb_id' => $this->kdbDoc?->id,

            //'kdb'    => $this->whenLoaded('kdbDoc', fn($kdbDoc) => $kdbDoc?->kdb),
            //'kdb_id' => $this->whenLoaded('kdbDoc', fn($kdbDoc) => $kdbDoc?->id),


            //'status'      => $this->status,
            //'comment'     => $this->comment,
            //'note'        => $this->note,
            //'meta'        => $this->meta,
            //'color'       => $this->color,
            //'created_at'  => $this->created_at,
            //'updated_at'  => $this->updated_at,
            //'collection'  => $this->collection,
            //'height'      => $this->height,

            //'_' => parent::toArray($request),
        ];
    }
}
